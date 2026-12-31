/* ------------------------------------------------------------------
   Data layer.
   Supabase when src/lib/supabase-config.js is filled in,
   browser storage otherwise. Nothing else in the app touches either.
-------------------------------------------------------------------*/
import { SUPABASE_URL, SUPABASE_ANON_KEY, IS_CONFIGURED } from './supabase-config';
import { SEED_PRODUCTS, SEED_SETTINGS } from './seed';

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

function cleanLegacyDemoContent(sc = {}) {
  const next = { ...sc };
  if (/demo/i.test(String(next.hero_badge || ''))) next.hero_badge = SEED_SETTINGS.site_content.hero_badge;
  if (/demo|sample/i.test(String(next.footer_badge || ''))) next.footer_badge = SEED_SETTINGS.site_content.footer_badge;
  if (/demo|sample/i.test(String(next.reviews_lead || ''))) next.reviews_lead = SEED_SETTINGS.site_content.reviews_lead;
  return next;
}

function mergeSettings(rawSettings) {
  const raw = rawSettings || {};
  const suffix = String(raw.store_suffix || '').trim().toLowerCase() === '(demo)' ? '' : raw.store_suffix;
  return {
    ...SEED_SETTINGS,
    ...raw,
    store_suffix: suffix ?? SEED_SETTINGS.store_suffix,
    payments: Array.isArray(raw.payments) && raw.payments.length ? raw.payments : SEED_SETTINGS.payments,
    categories: Array.isArray(raw.categories) && raw.categories.length ? raw.categories : SEED_SETTINGS.categories,
    about_team: Array.isArray(raw.about_team) ? raw.about_team : SEED_SETTINGS.about_team,
    site_content: cleanLegacyDemoContent({ ...SEED_SETTINGS.site_content, ...(raw.site_content || {}) }),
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
function hydrateProducts(rawProducts, settings) {
  const planMap = settings?.site_content?.product_plans || {};
  const termMap = settings?.site_content?.product_terms || {};
  const list = rawProducts?.length ? rawProducts : SEED_PRODUCTS;
  return list.map((p) => {
    const dbPlans = Array.isArray(p.plans) && p.plans.length ? p.plans : (Array.isArray(planMap[p.id]) ? planMap[p.id] : []);
    const term = p.licence_term || termMap[p.id] || '';
    return { ...p, plans: dbPlans, licence_term: term };
  });
}

export async function loadAll() {
  if (MODE === 'local') {
    const s = localRead();
    return { ...s, products: hydrateProducts(s.products, s.settings) };
  }
  const [products, settingsRows, orders] = await Promise.all([
    sb('products?select=*&order=sort.asc'),
    sb('settings?select=*&id=eq.1'),
    sb('orders?select=*&order=created_at.desc&limit=200'),
  ]);
  const settings = mergeSettings(settingsRows?.[0]);
  return {
    products: hydrateProducts(products, settings),
    settings,
    orders: orders || [],
  };
}

export async function upsertProduct(product) {
  const plans = Array.isArray(product.plans) ? product.plans : [];
  const licenceTerm = String(product.licence_term || '').trim();
  const payload = { ...product, plans };
  delete payload.licence_term;

  if (MODE === 'local') {
    const s = localRead();
    const saveItem = { ...payload, licence_term: licenceTerm };
    const exists = s.products.some((p) => p.id === product.id);
    const nextSettings = {
      ...s.settings,
      site_content: {
        ...(s.settings.site_content || {}),
        product_plans: { ...(s.settings.site_content?.product_plans || {}), [product.id]: plans },
        product_terms: { ...(s.settings.site_content?.product_terms || {}), [product.id]: licenceTerm },
      },
    };
    localWrite({
      ...s,
      settings: nextSettings,
      products: exists ? s.products.map((p) => (p.id === product.id ? saveItem : p)) : [...s.products, saveItem],
    });
    return saveItem;
  }

  // Persist optional metadata (licence_term + fallback product_plans if DB hasn't run SQL migration yet)
  const savePlanAndTermToSettings = async (includePlansFallback) => {
    const rows = await sb('settings?select=*&id=eq.1').catch(() => []);
    const cur = mergeSettings(rows?.[0]);
    const nextContent = {
      ...(cur.site_content || {}),
      product_terms: { ...(cur.site_content?.product_terms || {}), [product.id]: licenceTerm },
    };
    if (includePlansFallback) {
      nextContent.product_plans = { ...(cur.site_content?.product_plans || {}), [product.id]: plans };
    }
    await sb('settings?on_conflict=id', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify({ ...cur, id: 1, site_content: nextContent }),
    });
  };

  let row;
  let usedPlansFallback = false;
  try {
    const resRows = await sb('products?on_conflict=id', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify(payload),
    });
    row = resRows?.[0];
  } catch (err) {
    const msg = String(err?.message || '');
    if (/column.*plans|PGRST204.*plans|track_stock|stock_quantity/i.test(msg)) {
      const stripped = { ...payload };
      if (/plans/i.test(msg)) {
        delete stripped.plans;
        usedPlansFallback = true;
      }
      if (/track_stock/i.test(msg)) delete stripped.track_stock;
      if (/stock_quantity/i.test(msg)) delete stripped.stock_quantity;
      const resRows = await sb('products?on_conflict=id', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
        body: JSON.stringify(stripped),
      });
      row = resRows?.[0];
    } else {
      throw err;
    }
  }

  if (usedPlansFallback || licenceTerm) {
    await savePlanAndTermToSettings(usedPlansFallback);
  }
  emit();
  return { ...(row || payload), plans, licence_term: licenceTerm };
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
  if (!IS_CONFIGURED) {
    throw new Error('Connect Supabase first to send Resend email alerts.');
  }
  const sc = settings?.site_content || {};
  const toEmail = (sc.alert_email || settings?.email || '').trim();
  const isQuote = Boolean(order.is_quote);
  const currency = settings?.currency || 'Rs.';
  const totalDisplay = isQuote
    ? 'Quote request'
    : `${currency} ${Number(order.total || 0).toLocaleString('en-US')}`;

  const endpoint = `${SUPABASE_URL}/functions/v1/order-alert`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      to_email: toEmail,
      store_name: settings?.store_name || 'Octal Solution',
      dashboard_url: `${window.location.origin}${import.meta.env.BASE_URL}admin`,
      order_ref: order.ref || '',
      order_type: isQuote ? 'Quote Request' : 'New Order',
      product_name: order.product_name || '',
      quantity: isQuote ? `${order.quantity}+ seats` : String(order.quantity || 1),
      total: totalDisplay,
      payment_method: order.method || '',
      customer_name: order.customer_name || '',
      customer_whatsapp: order.customer_whatsapp || '',
      customer_email: order.customer_email || '',
      customer_city: order.customer_city || '',
      customer_organization: order.customer_organization || '',
      notes: order.notes || '',
    }),
  });

  const text = await res.text().catch(() => '');
  let data = null;
  try { data = JSON.parse(text); } catch { /* non-JSON */ }

  if (!res.ok) {
    if (res.status === 404 || !data) {
      throw new Error('Deploy the "order-alert" Edge Function in Supabase Dashboard first (see EMAIL-SETUP.md).');
    }
    throw new Error(data.error || `Resend error (${res.status})`);
  }
  if (data && data.ok === false) {
    throw new Error(data.error || 'Could not send email via Resend.');
  }
  return { ok: true, id: data?.id || null };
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

export async function adminChangePassword(newPassword) {
  if (MODE === 'local') {
    return { ok: false, error: 'Password changes work in live Supabase mode. Local demo password is fixed.' };
  }
  if (!accessToken) {
    return { ok: false, error: 'Please sign in again before changing your password.' };
  }
  const res = await fetchWithAuthRetry(() =>
    fetch(`${SUPABASE_URL}/auth/v1/user`, {
      method: 'PUT',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ password: newPassword }),
    })
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { ok: false, error: data?.msg || data?.message || data?.error_description || 'Could not update password.' };
  }
  return { ok: true };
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

/* ---------- image upload & compression ----------
   Compresses oversized raster images automatically in-browser so any photo
   (including >2MB phone/web downloads) uploads cleanly without crashing. */
const IMAGE_EXT_MIME = {
  svg: 'image/svg+xml',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  jfif: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  bmp: 'image/bmp',
  avif: 'image/avif',
  ico: 'image/x-icon',
};

function compressImageBlob(file, maxDim = 1024) {
  return new Promise((resolve) => {
    const ext = (file.name?.split('.').pop() || '').toLowerCase();
    // Skip vector SVGs, animated GIFs, or tiny files already <= 700 KB with clean MIME
    if (ext === 'svg' || file.type === 'image/svg+xml' || ext === 'gif' || (file.size <= 700 * 1024 && file.type.startsWith('image/'))) {
      resolve({ blob: file, ext: ext || 'png', type: file.type || IMAGE_EXT_MIME[ext] || 'image/png' });
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        URL.revokeObjectURL(url);
        let w = img.naturalWidth || img.width || 512;
        let h = img.naturalHeight || img.height || 512;
        if (w > maxDim || h > maxDim) {
          const ratio = Math.min(maxDim / w, maxDim / h);
          w = Math.max(1, Math.round(w * ratio));
          h = Math.max(1, Math.round(h * ratio));
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        canvas.toBlob(
          (webpBlob) => {
            if (webpBlob && webpBlob.size > 0 && webpBlob.size <= 1.8 * 1024 * 1024) {
              resolve({ blob: webpBlob, ext: 'webp', type: 'image/webp' });
            } else {
              canvas.toBlob(
                (pngBlob) => resolve(pngBlob ? { blob: pngBlob, ext: 'png', type: 'image/png' } : { blob: file, ext: ext || 'png', type: file.type || 'image/png' }),
                'image/png'
              );
            }
          },
          'image/webp',
          0.88
        );
      } catch {
        resolve({ blob: file, ext: ext || 'png', type: file.type || IMAGE_EXT_MIME[ext] || 'image/png' });
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({ blob: file, ext: ext || 'png', type: file.type || IMAGE_EXT_MIME[ext] || 'image/png' });
    };
    img.src = url;
  });
}

export async function uploadImage(file, folder = 'products') {
  if (!file) throw new Error('No file selected.');
  const rawExt = (file.name?.split('.').pop() || '').toLowerCase();
  const isImage = file.type?.startsWith('image/') || Boolean(IMAGE_EXT_MIME[rawExt]);
  if (!isImage) throw new Error('Please choose an image file (PNG, JPG, WebP, SVG).');

  const prepared = await compressImageBlob(file);
  if (prepared.blob.size > 2 * 1024 * 1024) {
    throw new Error('Image is still over 2 MB after compression. Please pick a smaller file.');
  }

  if (MODE === 'local') {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(String(fr.result));
      fr.onerror = () => reject(new Error('Could not read that file.'));
      fr.readAsDataURL(prepared.blob);
    });
  }

  const cleanFolder = String(folder || 'products').replace(/[^a-z0-9_-]/gi, '') || 'products';
  const path = `${cleanFolder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${prepared.ext}`;
  const res = await fetchWithAuthRetry(() =>
    fetch(`${SUPABASE_URL}/storage/v1/object/product-images/${path}`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${accessToken || SUPABASE_ANON_KEY}`,
        'Content-Type': prepared.type,
        'x-upsert': 'true',
      },
      body: prepared.blob,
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
