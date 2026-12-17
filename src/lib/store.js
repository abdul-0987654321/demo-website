/* ------------------------------------------------------------------
   Demo data store.
   Everything lives in localStorage so the Admin dashboard works on a
   static host (GitHub Pages). Swap the four functions at the bottom
   for API calls when a real backend exists.
-------------------------------------------------------------------*/

const KEY = 'novakey.demo.v1';

export const CATEGORIES = [
  { id: 'creative', label: 'Creative Software' },
  { id: 'office', label: 'Office & Productivity' },
  { id: 'os', label: 'Operating Systems' },
  { id: 'security', label: 'Security' },
  { id: 'bundle', label: 'Bundles' },
];

/* tile = the floating app-icon look. mark is a 2-letter badge,
   from/to are the gradient colours. Admin can edit both. */
const SEED_PRODUCTS = [
  {
    id: 'designsuite-pro',
    logo: `${import.meta.env.BASE_URL}logos/design-suite.svg`,
    name: 'DesignSuite Pro',
    category: 'creative',
    tagline: 'Full creative suite — 20+ apps for photo, vector, video and layout.',
    price: 7500,
    compareAt: 14000,
    unit: '/year',
    delivery: 'Own Email activation',
    badge: 'Best seller',
    featured: true,
    mark: 'Ds',
    from: '#38BDF8',
    to: '#6366F1',
    features: ['20+ desktop apps', 'Windows & Mac', '1 to 12 months', 'WhatsApp support'],
    stock: 'In stock',
  },
  {
    id: 'cloudoffice-365',
    logo: `${import.meta.env.BASE_URL}logos/cloud-office.svg`,
    name: 'CloudOffice 365',
    category: 'office',
    tagline: 'Ready-to-use account with docs, sheets, slides, mail and 1TB cloud.',
    price: 3000,
    compareAt: 5200,
    unit: '/year',
    delivery: 'Ready account',
    badge: 'Featured deal',
    featured: true,
    mark: 'Co',
    from: '#F97316',
    to: '#E11D48',
    features: ['Docs, Sheets, Slides, Mail', '1TB cloud storage', 'PC, Mac, phone & tablet', 'Login provided instantly'],
    stock: 'In stock',
  },
  {
    id: 'os-pro-workstation',
    logo: `${import.meta.env.BASE_URL}logos/os-pro.svg`,
    name: 'OS Pro Workstation',
    category: 'os',
    tagline: 'Lifetime workstation licence key with genuine activation.',
    price: 2200,
    compareAt: 4500,
    unit: 'lifetime',
    delivery: 'Licence key',
    badge: null,
    featured: true,
    mark: 'Os',
    from: '#22D3EE',
    to: '#2563EB',
    features: ['Lifetime activation', 'Retail-grade key', 'Clean install support', 'Warranty included'],
    stock: 'In stock',
  },
  {
    id: 'canvasmagic-pro',
    logo: `${import.meta.env.BASE_URL}logos/canvas-magic.svg`,
    name: 'CanvasMagic Pro',
    category: 'creative',
    tagline: 'Templates, brand kits and AI editing for everyday design work.',
    price: 1800,
    compareAt: 3600,
    unit: '/year',
    delivery: 'Own Email activation',
    badge: null,
    featured: false,
    mark: 'Cm',
    from: '#2DD4BF',
    to: '#0EA5E9',
    features: ['Unlimited templates', 'Brand kit', 'AI background tools', 'Team invite'],
    stock: 'In stock',
  },
  {
    id: 'videocut-studio',
    logo: `${import.meta.env.BASE_URL}logos/videocut.svg`,
    name: 'VideoCut Studio',
    category: 'creative',
    tagline: 'Timeline editing, motion titles and colour grading in one app.',
    price: 4200,
    compareAt: 7800,
    unit: '/year',
    delivery: 'Ready account',
    badge: null,
    featured: false,
    mark: 'Vc',
    from: '#A78BFA',
    to: '#7C3AED',
    features: ['4K timeline editing', 'Motion title packs', 'Colour grading', 'Export presets'],
    stock: 'In stock',
  },
  {
    id: 'office-desktop-plus',
    logo: `${import.meta.env.BASE_URL}logos/office-desktop.svg`,
    name: 'Office Desktop Plus',
    category: 'office',
    tagline: 'One-time desktop licence — no subscription, no renewals.',
    price: 2600,
    compareAt: 5000,
    unit: 'lifetime',
    delivery: 'Licence key',
    badge: null,
    featured: false,
    mark: 'Od',
    from: '#34D399',
    to: '#059669',
    features: ['One-time payment', 'Word, Sheet, Slide, Mail apps', 'Offline install', 'Warranty included'],
    stock: 'In stock',
  },
  {
    id: 'shieldguard-total',
    logo: `${import.meta.env.BASE_URL}logos/shieldguard.svg`,
    name: 'ShieldGuard Total',
    category: 'security',
    tagline: 'Antivirus, firewall and VPN for up to 5 devices.',
    price: 1500,
    compareAt: 3200,
    unit: '/year',
    delivery: 'Licence key',
    badge: null,
    featured: false,
    mark: 'Sg',
    from: '#FB7185',
    to: '#BE123C',
    features: ['5 devices', 'Real-time protection', 'Built-in VPN', 'Auto updates'],
    stock: 'In stock',
  },
  {
    id: 'studio-mega-bundle',
    logo: `${import.meta.env.BASE_URL}logos/mega-bundle.svg`,
    name: 'Studio Mega Bundle',
    category: 'bundle',
    tagline: 'DesignSuite + VideoCut + CanvasMagic together at one price.',
    price: 11000,
    compareAt: 23000,
    unit: '/year',
    delivery: 'Mixed delivery',
    badge: 'Save 52%',
    featured: true,
    mark: 'Mb',
    from: '#FBBF24',
    to: '#F59E0B',
    features: ['3 products in one', 'Single invoice', 'Priority support', 'Best value per app'],
    stock: 'In stock',
  },
];

const SEED_SETTINGS = {
  storeName: 'NovaKey Digital',
  storeSuffix: '(Demo)',
  tagline: "Pakistan's Trusted Digital Solutions Partner.",
  whatsapp: '923000000000',
  whatsappDisplay: '+92 300 0000000',
  email: 'support@novakey-demo.example',
  instagram: '@novakey.demo',
  currency: 'Rs.',
  adminPin: '1234',
  payments: [
    {
      id: 'wallet',
      label: 'Mobile Wallet',
      note: 'Instant — wallet to wallet',
      bank: 'Demo Wallet',
      title: 'NovaKey Digital (Demo)',
      number: '0300-0000000',
      extra: 'Account title must match exactly',
    },
    {
      id: 'bank',
      label: 'Bank Transfer',
      note: 'IBFT / online transfer',
      bank: 'Demo Bank Limited',
      title: 'NovaKey Digital (Demo)',
      number: 'PK00DEMO0000000000000000',
      extra: 'Branch code 0000',
    },
  ],
};

const SEED = {
  products: SEED_PRODUCTS,
  settings: SEED_SETTINGS,
  orders: [],
};

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(SEED);
    const parsed = JSON.parse(raw);
    return {
      products: Array.isArray(parsed.products) && parsed.products.length ? parsed.products : SEED.products,
      settings: { ...SEED_SETTINGS, ...(parsed.settings || {}) },
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
    };
  } catch {
    return structuredClone(SEED);
  }
}

function write(next) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode / quota — demo keeps working in memory */
  }
  window.dispatchEvent(new Event('novakey:store'));
  return next;
}

export function getState() {
  return read();
}

export function saveProducts(products) {
  const s = read();
  return write({ ...s, products });
}

export function saveSettings(settings) {
  const s = read();
  return write({ ...s, settings: { ...s.settings, ...settings } });
}

export function addOrder(order) {
  const s = read();
  return write({ ...s, orders: [order, ...s.orders].slice(0, 200) });
}

export function resetDemo() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
  window.dispatchEvent(new Event('novakey:store'));
}

export function newOrderRef() {
  return `NK-${Math.floor(100000 + Math.random() * 900000)}`;
}

export function money(settings, n) {
  if (typeof n !== 'number' || Number.isNaN(n)) return '—';
  return `${settings.currency} ${n.toLocaleString('en-US')}`;
}

export function categoryLabel(id) {
  return CATEGORIES.find((c) => c.id === id)?.label ?? 'Other';
}
