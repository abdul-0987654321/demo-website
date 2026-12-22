/* ------------------------------------------------------------------
   Data layer.
   Supabase when src/lib/supabase-config.js is filled in,
   browser storage otherwise. Nothing else in the app touches either.
-------------------------------------------------------------------*/
import { SUPABASE_URL, SUPABASE_ANON_KEY, IS_CONFIGURED } from './supabase-config';
import { SEED_PRODUCTS, SEED_SETTINGS, DEFAULT_CONTENT } from './seed';

const LOCAL_KEY = 'novakey.store.v2';
const TOKEN_KEY = 'novakey.admin.token';
const REFRESH_KEY = 'novakey.admin.refresh';
const LOCAL_ADMIN_PASSWORD = 'demo123';
const SESSION_EXPIRED_MSG = 'Your admin session expired. Please sign in again.';
export const MODE = IS_CONFIGURED ? 'supabase' : 'local';

let accessToken = null;
let refreshToken = null;
let refreshInFlight = null;

export function setAccessToken(token) {
  accessToken = token || null;
}
export function getAccessToken() {
  return accessToken;
}

const authExpiredListeners = new Set();
export function onAuthExpired(cb) {
  authExpiredListeners.add(cb);
  return () => authExpiredListeners.delete(cb);
}
function emitAuthExpired() {
  authExpiredListeners.forEach((cb) => {
    try { cb(SESSION_EXPIRED_MSG); } catch { /* ignore */ }
  });
}

/* ---------- events ---------- */
const EVENT = 'novakey:changed';
export function onChange(cb) {
  window.addEventListener(EVENT, cb);
  window.addEventListener('storage', cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener('storage', cb);
  };
}
function emit() { window.dispatchEvent(new Event(EVENT)); }

/* ---------- supabase REST ---------- */
function isTokenExpiringSoon(token, skewSeconds = 60) {
  if (!token) return false;
  try {
    const parts = token.split('.');
    if (parts.length < 2) return false;
    const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(b64));
    if (typeof payload.exp !== 'number') return false;
    return payload.exp * 1000 <= Date.now() + skewSeconds * 1000;
  } catch {
    return false;
  }
}

async function isAuthFailureResponse(res) {
  if (res.status === 401 || res.status === 403) return true;
  if (res.status === 400) {
    try {
      const txt = await res.clone().text();
      return /"statusCode"\s*:\s*"?40[13]"?|Unauthorized|AccessDenied|exp["']?\s*claim|jwt.*expired|invalid.*jwt/i.test(txt);
    } catch {
      return false;
    }
  }
  return false;
}

async function refreshSession() {
  if (!refreshToken) return false;
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async () => {
    try {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_ANON_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.access_token) return false;

      setAccessToken(data.access_token);
      refreshToken = data.refresh_token || refreshToken;
      try {
        sessionStorage.setItem(TOKEN_KEY, data.access_token);
        if (refreshToken) sessionStorage.setItem(REFRESH_KEY, refreshToken);
      } catch { /* private mode */ }
      return true;
    } catch {
      return false;
    } finally {
      refreshInFlight = null;
    }
  })();

  return refreshInFlight;
}

async function fetchWithAuthRetry(doFetch) {
  if (accessToken && isTokenExpiringSoon(accessToken, 60)) {
    const refreshed = await refreshSession();
    if (!refreshed) {
      adminSignOut();
      emitAuthExpired();
      throw new Error(SESSION_EXPIRED_MSG);
    }
  }

  const usedAccessToken = Boolean(accessToken);
  let res = await doFetch();

  if (usedAccessToken && await isAuthFailureResponse(res)) {
    const refreshed = await refreshSession();
    if (!refreshed) {
      adminSignOut();
      emitAuthExpired();
      throw new Error(SESSION_EXPIRED_MSG);
    }
    res = await doFetch();
    if (await isAuthFailureResponse(res)) {
      adminSignOut();
      emitAuthExpired();
      throw new Error(SESSION_EXPIRED_MSG);
    }
  }

  return res;
}

async function sb(path, options = {}) {
  const res = await fetchWithAuthRetry(() =>
    fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
      ...options,
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${accessToken || SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
        ...(options.headers || {}),
      },
    })
  );
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}

function mergeSettings(rawSettings) {
  const raw = rawSettings || {};
  return {
    ...SEED_SETTINGS,
    ...raw,
    payments: Array.isArray(raw.payments) && raw.payments.length ? raw.payments : SEED_SETTINGS.payments,
    categories: Array.isArray(raw.categories) && raw.categories.length ? raw.categories : SEED_SETTINGS.categories,
    about_team: Array.isArray(raw.about_team) ? raw.about_team : SEED_SETTINGS.about_team,
    site_content: { ...SEED_SETTINGS.site_content, ...(raw.site_content || {}) },
  };
}

/* ---------- local fallback ---------- */
function localRead() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return { products: SEED_PRODUCTS, settings: mergeSettings(null), orders: [] };
    const p = JSON.parse(raw);
    return {
      products: Array.isArray(p.products) && p.products.length ? p.products : SEED_PRODUCTS,
      settings: mergeSettings(p.settings),
      orders: Array.isArray(p.orders) ? p.orders : [],
    };
  } catch {
    return { products: SEED_PRODUCTS, settings: mergeSettings(null), orders: [] };
  }
}
function localWrite(next) {
  try { localStorage.setItem(LOCAL_KEY, JSON.stringify(next)); } catch { /* quota / private mode */ }
  emit();
}

/* ---------- public API ---------- */
export async function loadAll() {
  if (MODE === 'local') return localRead();
  const [products, settingsRows, orders] = await Promise.all([
    sb('products?select=*&order=sort.asc'),
    sb('settings?select=*&id=eq.1'),
    sb('orders?select=*&order=created_at.desc&limit=200'),
  ]);
  return {
    products: products?.length ? products : SEED_PRODUCTS,
    settings: mergeSettings(settingsRows?.[0]),
    orders: orders || [],
  };
}

export async function upsertProduct(product) {
  if (MODE === 'local') {
    const s = localRead();
    const exists = s.products.some((p) => p.id === product.id);
    localWrite({ ...s, products: exists ? s.products.map((p) => (p.id === product.id ? product : p)) : [...s.products, product] });
    return product;
  }
  const [row] = await sb('products?on_conflict=id', {
    method: 'POST',
    headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
    body: JSON.stringify(product),
  });
  emit();
  return row;
}

export async function deleteProduct(id) {
  if (MODE === 'local') {
    const s = localRead();
    localWrite({ ...s, products: s.products.filter((p) => p.id !== id) });
    return;
  }
  await sb(`products?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
  emit();
}

export async function saveSettings(settings) {
  if (MODE === 'local') {
    const s = localRead();
    localWrite({ ...s, settings: { ...s.settings, ...settings } });
    return;
  }
  await sb('settings?on_conflict=id', {
    method: 'POST',
    headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
    body: JSON.stringify({ ...settings, id: 1 }),
  });
  emit();
}

export async function createOrder(order) {
  if (MODE === 'local') {
    const s = localRead();
    localWrite({ ...s, orders: [order, ...s.orders].slice(0, 200) });
    return order;
  }
  const [row] = await sb('orders', { method: 'POST', body: JSON.stringify(order) });
  emit();
  return row;
}

export async function sendOrderEmail(order, settings) {
  const sc = settings?.site_content || {};
  const serviceId = (sc.emailjs_service_id || import.meta.env.VITE_EMAILJS_SERVICE_ID || DEFAULT_CONTENT.emailjs_service_id || '').trim();
  const templateId = (sc.emailjs_template_id || import.meta.env.VITE_EMAILJS_TEMPLATE_ID || DEFAULT_CONTENT.emailjs_template_id || '').trim();
  const publicKey = (sc.emailjs_public_key || import.meta.env.VITE_EMAILJS_PUBLIC_KEY || DEFAULT_CONTENT.emailjs_public_key || '').trim();
  const toEmail = (sc.alert_email || settings?.email || '').trim();
  if (!serviceId || !templateId || !publicKey || !toEmail) return { skipped: true };

  const isQuote = Boolean(order.is_quote);
  const currency = settings?.currency || 'Rs.';
  const totalDisplay = isQuote
    ? 'Quote request'
    : `${currency} ${Number(order.total || 0).toLocaleString('en-US')}`;

  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: {
        to_email: toEmail,
        name: settings?.store_name || 'NovaKey Digital',
        email: (order.customer_email && order.customer_email.includes('@')) ? order.customer_email.trim() : toEmail,
        store_name: settings?.store_name || 'NovaKey Digital',
        order_ref: order.ref || '',
        order_type: isQuote ? 'Quote Request' : 'New Order',
        product_name: order.product_name || '',
        quantity: isQuote ? `${order.quantity}+ seats` : String(order.quantity || 1),
        total: totalDisplay,
        payment_method: order.method || '',
        customer_name: order.customer_name || '',
        customer_whatsapp: order.customer_whatsapp || '',
        customer_whatsapp_digits: String(order.customer_whatsapp || '').replace(/\D/g, ''),
        customer_email: order.customer_email || '—',
        customer_city: order.customer_city || '—',
        customer_organization: order.customer_organization || '—',
        notes: order.notes || '—',
      },
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`EmailJS error (${res.status}): ${body || 'Check Service ID, Template ID, Public Key, and {{to_email}}.'}`);
  }
  return { ok: true };
}

export async function updateOrderStatus(ref, status) {
  if (MODE === 'local') {
    const s = localRead();
    localWrite({ ...s, orders: s.orders.map((o) => (o.ref === ref ? { ...o, status } : o)) });
    return;
  }
  await sb(`orders?ref=eq.${encodeURIComponent(ref)}`, { method: 'PATCH', body: JSON.stringify({ status }) });
  emit();
}

export async function adminSignIn(email, password) {
  if (MODE === 'local') {
    return password === LOCAL_ADMIN_PASSWORD
      ? { ok: true }
      : { ok: false, error: 'Incorrect password.' };
  }
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.access_token) {
      return {
        ok: false,
        error: data?.error_description || data?.msg || data?.message || 'Sign in failed.',
      };
    }
    setAccessToken(data.access_token);
    refreshToken = data.refresh_token || null;
    try {
      sessionStorage.setItem(TOKEN_KEY, data.access_token);
      if (refreshToken) sessionStorage.setItem(REFRESH_KEY, refreshToken);
      else sessionStorage.removeItem(REFRESH_KEY);
    } catch { /* private mode */ }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err?.message || 'Sign in failed.' };
  }
}

export function adminSignOut() {
  setAccessToken(null);
  refreshToken = null;
  try {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(REFRESH_KEY);
  } catch { /* private mode */ }
}

export function restoreSession() {
  try {
    const token = sessionStorage.getItem(TOKEN_KEY);
    const rToken = sessionStorage.getItem(REFRESH_KEY);
    refreshToken = rToken || null;
    if (token) {
      setAccessToken(token);
      return token;
    }
  } catch { /* private mode */ }
  return null;
}

/* ---------- image upload ----------
   Supabase Storage when configured, otherwise an inline data URL
   so the admin still works on a static host.                      */
export async function uploadImage(file, folder = 'products') {
  if (!file) throw new Error('No file selected.');
  if (!file.type.startsWith('image/')) throw new Error('Please choose an image file.');
  if (file.size > 2 * 1024 * 1024) throw new Error('Image must be under 2 MB.');

  if (MODE === 'local') {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(String(fr.result));
      fr.onerror = () => reject(new Error('Could not read that file.'));
      fr.readAsDataURL(file);
    });
  }

  const ext = (file.name.split('.').pop() || 'png').toLowerCase();
  const cleanFolder = String(folder || 'products').replace(/[^a-z0-9_-]/gi, '') || 'products';
  const path = `${cleanFolder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const res = await fetchWithAuthRetry(() =>
    fetch(`${SUPABASE_URL}/storage/v1/object/product-images/${path}`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${accessToken || SUPABASE_ANON_KEY}`,
        'Content-Type': file.type,
        'x-upsert': 'true',
      },
      body: file,
    })
  );
  if (!res.ok) throw new Error(`Upload failed: ${res.status} ${await res.text()}`);
  return `${SUPABASE_URL}/storage/v1/object/public/product-images/${path}`;
}

export function newOrderRef() {
  return `NK-${Math.floor(100000 + Math.random() * 900000)}`;
}

export async function resetLocal() {
  try { localStorage.removeItem(LOCAL_KEY); } catch { /* ignore */ }
  emit();
}
