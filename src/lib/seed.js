export const CATEGORIES = [
  { id: 'creative', label: 'Creative Software', blurb: 'Photo, vector, video and layout tools for design work.' },
  { id: 'office', label: 'Office & Productivity', blurb: 'Documents, spreadsheets, slides, mail and cloud storage.' },
  { id: 'os', label: 'Operating Systems', blurb: 'Genuine workstation and desktop licences with lifetime activation.' },
  { id: 'ai', label: 'AI Tools', blurb: 'Writing, image and assistant tools with full accounts.' },
  { id: 'security', label: 'Security & Privacy', blurb: 'Antivirus, firewall and VPN protection for your devices.' },
  { id: 'assets', label: 'Stock & Design Assets', blurb: 'Stock photos, templates, fonts and mockups.' },
  { id: 'bundle', label: 'Bundles', blurb: 'Several products together at one combined price.' },
];

export const SEED_PRODUCTS = [
  { id: 'designsuite-pro', name: 'DesignSuite Pro', category: 'creative', tagline: 'Full creative suite — 20+ apps for photo, vector, video and layout.', price: 7500, compare_at: 14000, unit: '/year', delivery: 'Own Email activation', badge: 'Best seller', featured: true, best_seller: true, image_url: 'brand/products/design-suite.svg', features: ['20+ desktop apps', 'Windows & Mac', '1 to 12 months', 'WhatsApp support'], description: 'A complete creative toolkit covering photo editing, vector illustration, page layout, video editing and motion graphics. Activation is linked to your own email address so the licence stays with you.', stock: 'In stock', sort: 1 },
  { id: 'cloudoffice-365', name: 'CloudOffice 365', category: 'office', tagline: 'Ready-to-use account with docs, sheets, slides, mail and 1TB cloud.', price: 3000, compare_at: 5200, unit: '/year', delivery: 'Ready account', badge: 'Featured deal', featured: true, best_seller: true, image_url: 'brand/products/cloud-office.svg', features: ['Docs, Sheets, Slides, Mail', '1TB cloud storage', 'PC, Mac, phone & tablet', 'Login provided instantly'], description: 'A ready account with the full desktop and web office apps plus a terabyte of cloud storage. Credentials are sent on WhatsApp as soon as payment is confirmed.', stock: 'In stock', sort: 2 },
  { id: 'os-pro-workstation', name: 'OS Pro Workstation', category: 'os', tagline: 'Lifetime workstation licence key with genuine activation.', price: 2200, compare_at: 4500, unit: 'lifetime', delivery: 'Licence key', badge: null, featured: true, best_seller: true, image_url: 'brand/products/os-pro.svg', features: ['Lifetime activation', 'Retail-grade key', 'Clean install support', 'Warranty included'], description: 'A retail-grade workstation licence that activates permanently on one machine. Clean-install help over WhatsApp is included.', stock: 'In stock', sort: 3 },
  { id: 'os-home-edition', name: 'OS Home Edition', category: 'os', tagline: 'Lifetime desktop licence for home and study machines.', price: 1600, compare_at: 3200, unit: 'lifetime', delivery: 'Licence key', badge: null, featured: false, best_seller: false, image_url: 'brand/products/os-home.svg', features: ['Lifetime activation', 'One device', 'Install support', 'Warranty included'], description: 'The home edition licence, ideal for a family or study machine. Same genuine activation, lower price than the workstation edition.', stock: 'In stock', sort: 4 },
  { id: 'canvasmagic-pro', name: 'CanvasMagic Pro', category: 'creative', tagline: 'Templates, brand kits and AI editing for everyday design work.', price: 1800, compare_at: 3600, unit: '/year', delivery: 'Own Email activation', badge: null, featured: false, best_seller: false, image_url: 'brand/products/canvas-magic.svg', features: ['Unlimited templates', 'Brand kit', 'AI background tools', 'Team invite'], description: 'Drag-and-drop design with thousands of templates, a brand kit for consistent colours and fonts, and AI background removal.', stock: 'In stock', sort: 5 },
  { id: 'videocut-studio', name: 'VideoCut Studio', category: 'creative', tagline: 'Timeline editing, motion titles and colour grading in one app.', price: 4200, compare_at: 7800, unit: '/year', delivery: 'Ready account', badge: null, featured: false, best_seller: false, image_url: 'brand/products/videocut.svg', features: ['4K timeline editing', 'Motion title packs', 'Colour grading', 'Export presets'], description: 'A full video editing suite with 4K timeline support, animated title packs, colour grading tools and ready export presets for social platforms.', stock: 'In stock', sort: 6 },
  { id: 'office-desktop-plus', name: 'Office Desktop Plus', category: 'office', tagline: 'One-time desktop licence — no subscription, no renewals.', price: 2600, compare_at: 5000, unit: 'lifetime', delivery: 'Licence key', badge: null, featured: false, best_seller: false, image_url: 'brand/products/office-desktop.svg', features: ['One-time payment', 'Word, Sheet, Slide, Mail apps', 'Offline install', 'Warranty included'], description: 'The desktop office suite as a one-time purchase. Installs offline and never asks for a renewal.', stock: 'In stock', sort: 7 },
  { id: 'writerai-plus', name: 'WriterAI Plus', category: 'ai', tagline: 'AI writing and research assistant with a full yearly account.', price: 3500, compare_at: 6500, unit: '/year', delivery: 'Ready account', badge: null, featured: false, best_seller: false, image_url: 'brand/products/writer-ai.svg', features: ['Unlimited prompts', 'Long-document mode', 'File uploads', 'Priority speed'], description: 'A full-tier AI assistant account for writing, research and document work, with file uploads and priority response speed.', stock: 'In stock', sort: 8 },
  { id: 'imagegen-studio', name: 'ImageGen Studio', category: 'ai', tagline: 'AI image generation with commercial usage rights.', price: 2800, compare_at: 5400, unit: '/year', delivery: 'Ready account', badge: null, featured: false, best_seller: false, image_url: 'brand/products/imagegen.svg', features: ['Unlimited generations', 'Commercial rights', 'Upscaling', 'Private mode'], description: 'Generate images and product mockups with commercial usage rights, built-in upscaling and a private generation mode.', stock: 'In stock', sort: 9 },
  { id: 'shieldguard-total', name: 'ShieldGuard Total', category: 'security', tagline: 'Antivirus, firewall and VPN for up to 5 devices.', price: 1500, compare_at: 3200, unit: '/year', delivery: 'Licence key', badge: null, featured: false, best_seller: false, image_url: 'brand/products/shieldguard.svg', features: ['5 devices', 'Real-time protection', 'Built-in VPN', 'Auto updates'], description: 'Complete protection across five devices with real-time scanning, a managed firewall and an unlimited built-in VPN.', stock: 'In stock', sort: 10 },
  { id: 'vaultvpn-premium', name: 'VaultVPN Premium', category: 'security', tagline: 'Private browsing across 60+ countries, 10 devices.', price: 1200, compare_at: 2600, unit: '/year', delivery: 'Ready account', badge: null, featured: false, best_seller: false, image_url: 'brand/products/vaultvpn.svg', features: ['60+ countries', '10 devices', 'No activity logs', 'Fast streaming servers'], description: 'A premium VPN account covering more than sixty countries with no activity logging and servers tuned for streaming.', stock: 'In stock', sort: 11 },
  { id: 'stockvault-library', name: 'StockVault Library', category: 'assets', tagline: 'Stock photos, vectors and templates with commercial licence.', price: 2400, compare_at: 4800, unit: '/year', delivery: 'Ready account', badge: null, featured: false, best_seller: false, image_url: 'brand/products/stockvault.svg', features: ['Millions of assets', 'Commercial licence', 'Photos, vectors, video', 'Unlimited downloads'], description: 'Unlimited downloads across a huge stock library of photos, vectors, templates and video clips, all under a commercial licence.', stock: 'In stock', sort: 12 },
  { id: 'fontforge-collection', name: 'FontForge Collection', category: 'assets', tagline: 'Premium font families and mockup packs for brand work.', price: 1400, compare_at: 3000, unit: 'lifetime', delivery: 'Licence key', badge: null, featured: false, best_seller: false, image_url: 'brand/products/fontforge.svg', features: ['300+ font families', 'Mockup packs', 'Commercial use', 'Lifetime access'], description: 'A curated collection of premium font families and product mockup packs, licensed for commercial client work.', stock: 'In stock', sort: 13 },
  { id: 'studio-mega-bundle', name: 'Studio Mega Bundle', category: 'bundle', tagline: 'DesignSuite + VideoCut + CanvasMagic together at one price.', price: 11000, compare_at: 23000, unit: '/year', delivery: 'Mixed delivery', badge: 'Save 52%', featured: true, best_seller: false, image_url: 'brand/products/mega-bundle.svg', features: ['3 products in one', 'Single invoice', 'Priority support', 'Best value per app'], description: 'Our three most popular creative products bundled together on a single invoice, with priority support across all of them.', stock: 'In stock', sort: 14 },
  { id: 'office-security-bundle', name: 'Office + Security Bundle', category: 'bundle', tagline: 'CloudOffice 365 and ShieldGuard Total in one package.', price: 3900, compare_at: 8200, unit: '/year', delivery: 'Mixed delivery', badge: 'Save 52%', featured: false, best_seller: false, image_url: 'brand/products/office-security.svg', features: ['2 products in one', 'Single invoice', 'Covers 5 devices', 'Priority support'], description: 'Everyday office work plus full device protection, bundled on one invoice and covering up to five devices.', stock: 'In stock', sort: 15 },
];

export const DEFAULT_TEAM = [
  {
    id: 'founder',
    name: 'Founder',
    role: 'Founder',
    bio: 'Started the platform with a clear vision to make authentic software licences accessible at honest local prices.',
    image_url: '',
  },
  {
    id: 'ceo',
    name: 'Chief Executive Officer',
    role: 'Chief Executive Officer (CEO)',
    bio: 'Leads company growth, official software licensing partnerships, and long-term strategy across every product line.',
    image_url: '',
  },
  {
    id: 'operations-manager',
    name: 'Operations Manager',
    role: 'Operations Manager',
    bio: 'Oversees fast payment verification, WhatsApp activation support, and warranty replacements for customers and teams.',
    image_url: '',
  },
];

export const DEFAULT_CONTENT = {
  ticker: ['100% Genuine', 'Instant Delivery', 'Warranty on Every Order', '5,000+ Customers'],
  hero_badge: 'Instant delivery · Official licences',
  hero_title_1: 'Authentic Software.',
  hero_title_2: 'Unbeatable Prices.',
  hero_subtitle: 'Genuine licences and keys, made accessible.',
  hero_chips: ['Instant delivery', '12-month warranty', 'Local payment'],
  hero_primary_cta: 'Browse products',
  hero_whatsapp_cta: 'Order on WhatsApp',
  stat_1_value: 5000,
  stat_1_suffix: '+',
  stat_1_label: 'Customers',
  stat_2_value: 100,
  stat_2_suffix: '%',
  stat_2_label: 'Genuine',
  stat_3_value: 12,
  stat_3_suffix: 'm',
  stat_3_label: 'Warranty',
  featured_eyebrow: 'Featured',
  featured_title: 'Top picks at',
  featured_accent: 'local prices',
  featured_lead: 'Our most ordered licences, priced for this market.',
  categories_eyebrow: 'Categories',
  categories_title: 'Shop by',
  categories_accent: 'category',
  categories_lead: 'Everything we stock, grouped by what you actually need it for.',
  best_eyebrow: 'Best sellers',
  best_title: 'What people buy',
  best_accent: 'most',
  why_eyebrow: 'Why us',
  why_title: 'Why choose',
  comparison_eyebrow: 'Comparison',
  comparison_title: 'Genuine vs',
  comparison_accent: 'cracked',
  comparison_lead: 'Cracked software looks free until it costs you a client, a deadline or a bank account.',
  reviews_eyebrow: 'Reviews',
  reviews_title: 'What customers',
  reviews_accent: 'say',
  reviews_lead: 'Verified feedback from our recent customers.',
  how_eyebrow: 'How it works',
  how_title: 'Three steps,',
  how_accent: 'minutes not days',
  payments_eyebrow: 'Payment',
  payments_title: 'How you can',
  payments_accent: 'pay',
  payments_lead: 'Local methods in rupees. No foreign card required.',
  business_eyebrow: 'For businesses',
  business_title: 'Licensing 5 seats or more?',
  business_body: 'Volume pricing across workstation, office and creative licences, delivered on a single invoice with one point of contact and setup support for your team.',
  business_cta: 'Request business quote',
  missing_title: 'Can’t find the software you need?',
  missing_body: 'Send us the name on WhatsApp. We source most titles within a day and quote you a local price before you commit to anything.',
  missing_cta: 'Request on WhatsApp',
  final_title: 'Go genuine',
  final_accent: 'today',
  final_body: 'Official licences, local prices and a real person on WhatsApp when you need help.',
  about_eyebrow: 'About',
  about_lead_extra: 'We make genuine software affordable for freelancers, students and small businesses who were otherwise being pushed toward cracked downloads.',
  team_eyebrow: 'Leadership',
  team_title: 'Meet the',
  team_accent: 'team',
  team_lead: 'The people behind the store, activation support and licensing partnerships.',
  footer_blurb: 'Genuine software licences, keys and ready accounts at local prices — with instant delivery and a warranty on every order.',
  footer_badge: '100% Genuine software licences & local support.',
  why_cards: [
    { title: '100% genuine', body: 'Official licences only. Nothing cracked, nothing patched, nothing that breaks at the next update.' },
    { title: 'Instant delivery', body: 'Most orders are delivered within minutes of the payment receipt being confirmed.' },
    { title: 'Local payment', body: 'Pay by mobile wallet or bank transfer in rupees. No foreign card needed.' },
    { title: 'Real support', body: 'A person answers on WhatsApp. Setup and activation help is included.' },
  ],
  cracked_title: 'Cracked software',
  cracked_points: [
    'Breaks after the next update',
    'Bundled malware and keyloggers',
    'No support if anything goes wrong',
    'Cannot be used for client work',
    'Bank and account details at risk',
  ],
  genuine_points: [
    'Updates normally, forever',
    'Clean official installer',
    'WhatsApp support included',
    'Safe for commercial work',
    'Warranty and replacement',
  ],
  reviews: [
    { name: 'Hamza A.', handle: '@hamza.designs', text: 'Ordered the creative suite at 11pm and had my activation before midnight. Everything updates normally, which is more than I can say for what I was using before.', product: 'DesignSuite Pro', stars: 5 },
    { name: 'Sana K.', handle: '@sana.studio', text: 'I was nervous about paying by transfer first, but the order reference and the WhatsApp reply made it feel proper. Second order now.', product: 'CloudOffice 365', stars: 5 },
    { name: 'Bilal R.', handle: '@bilalrehman', text: 'Key worked on the first try and they walked me through the clean install on WhatsApp. Did not expect that for the price.', product: 'OS Pro Workstation', stars: 5 },
    { name: 'Ayesha M.', handle: '@ayesha.makes', text: 'The bundle saved me about half of what three separate subscriptions were costing. Single invoice too, which my accountant liked.', product: 'Studio Mega Bundle', stars: 5 },
    { name: 'Usman T.', handle: '@usman.tech', text: 'Had one key stop working after a motherboard change. Messaged them, replaced the same day, no argument.', product: 'OS Home Edition', stars: 5 },
    { name: 'Fatima Z.', handle: '@fatima.writes', text: 'Delivery was genuinely within minutes. I have paid five times more elsewhere and waited two days.', product: 'WriterAI Plus', stars: 5 },
  ],
  steps: [
    { title: 'Pick your product', body: 'Browse the catalog and choose the licence that fits. Every price is shown up front.' },
    { title: 'Pay & send receipt', body: 'Our account details appear at checkout with your order reference. Pay, then send the screenshot on WhatsApp.' },
    { title: 'Get activated', body: 'We verify and deliver your key or account, usually within minutes, with setup help included.' },
  ],
  steps_link: 'See the full walkthrough',
  about_values: [
    { title: 'Only genuine licences', body: 'We do not sell cracked or patched software. Every key and account we hand over is an official licence that updates normally.' },
    { title: 'Delivery in minutes', body: 'Orders are processed by a person, not a queue. Most customers are activated within minutes of sending their receipt.' },
    { title: 'Support that answers', body: 'Installation and activation help is included with every order, on the same WhatsApp chat you ordered from.' },
    { title: 'Priced for this market', body: 'International list prices do not work here. We price in rupees, for buyers here, with local payment methods.' },
  ],
  about_stats: [
    { value: '5,000+', label: 'Orders delivered' },
    { value: 'Minutes', label: 'Typical delivery time' },
    { value: '12 months', label: 'Warranty on every order' },
  ],
  faqs: [
    { q: 'Is the software genuine?', a: 'Yes. Everything we sell is an official licence, key or account. We never sell cracked or patched software, and every order carries a warranty for its full term.' },
    { q: 'What is the difference between "Own Email" and "Ready Account"?', a: 'With Own Email, the activation or team invite is attached to your own email address, so the licence stays under your control. With Ready Account, you receive fresh dedicated credentials that are ready to log in with straight away.' },
    { q: 'How do I place an order?', a: 'Pick a product, click Order now, and fill in your name and WhatsApp number. You will get an order reference and our payment account details on the next screen, then send us the receipt on WhatsApp.' },
    { q: 'How fast is delivery?', a: 'Most orders are delivered within minutes of the payment receipt being confirmed. Bundles and business orders can take a little longer because more accounts have to be prepared.' },
    { q: 'Which payment methods do you accept?', a: 'Mobile wallet and bank transfer, both in rupees. You do not need a foreign card. The exact account details are shown on screen after you place an order.' },
    { q: 'What if my key stops working?', a: 'Message us with your order reference inside the warranty period and we will replace the key or re-issue the account at no cost. This covers things like hardware changes and account resets.' },
    { q: 'Do you offer refunds?', a: 'If we cannot deliver a working licence, you get a full refund. Once a key or account has been delivered and activated it cannot be refunded, which is standard for digital licences — but the warranty replacement covers you if it stops working.' },
    { q: 'Do you help with installation?', a: 'Yes. Setup and activation help over WhatsApp is included with every order at no extra cost.' },
    { q: 'Can I buy several licences for my team?', a: 'Yes. Request a business quote and we will price the seats together, send a single invoice and prepare all the accounts at once.' },
  ],
  alert_email: '',
};

export function getCategories(settings) {
  return Array.isArray(settings?.categories) && settings.categories.length
    ? settings.categories
    : CATEGORIES;
}

export function getContent(settings) {
  return { ...DEFAULT_CONTENT, ...(settings?.site_content || {}) };
}

export function getTeam(settings) {
  return Array.isArray(settings?.about_team) ? settings.about_team : DEFAULT_TEAM;
}

export function isOutOfStock(product) {
  if (!product) return false;
  const s = String(product.stock || '').trim().toLowerCase();
  if (s === 'out of stock' || s === 'sold out') return true;
  return Boolean(product.track_stock) && Math.max(0, Number(product.stock_quantity) || 0) === 0;
}

export function getProductPlans(product) {
  if (!Array.isArray(product?.plans)) return [];
  return product.plans
    .filter((pl) => pl && String(pl.name || '').trim())
    .map((pl, idx) => ({
      id: String(pl.id || `plan-${idx + 1}`),
      name: String(pl.name).trim(),
      badge: pl.badge ? String(pl.badge).trim() : '',
      price: Number(pl.price) || 0,
      compare_at: Number(pl.compare_at) || 0,
      unit: String(pl.unit ?? product?.unit ?? '').trim(),
      licence_term: String(pl.licence_term || '').trim(),
      delivery: String(pl.delivery || '').trim(),
      features: Array.isArray(pl.features) ? pl.features.map((f) => String(f).trim()).filter(Boolean) : [],
    }));
}

export function formatLicenceTerm(unit = '', customTerm = '') {
  const custom = String(customTerm || '').trim();
  if (custom) return custom;
  const raw = String(unit || '').trim().toLowerCase();
  if (!raw) return 'Standard';
  if (raw.includes('life')) return 'Lifetime';
  if (raw.includes('week')) return 'Weekly';
  if (raw.includes('day')) return 'Daily';
  const monthMatch = raw.match(/(\d+)\s*mo/);
  if (monthMatch) return `${monthMatch[1]} Months`;
  if (raw.includes('month') || raw === '/mo' || raw === 'mo') return 'Monthly';
  const yearMatch = raw.match(/(\d+)\s*y/);
  if (yearMatch) return `${yearMatch[1]} Years`;
  if (raw.includes('year') || raw.includes('yr')) return 'Yearly';
  const stripped = String(unit || '').replace(/^\//, '').trim();
  return stripped ? stripped.charAt(0).toUpperCase() + stripped.slice(1) : 'Standard';
}

export const SEED_SETTINGS = {
  id: 1,
  store_name: 'Octal Solution',
  store_suffix: '',
  tagline: "Pakistan's Trusted Digital Solutions Partner.",
  whatsapp: '923000000000',
  whatsapp_display: '+92 300 0000000',
  email: 'orders@octalsolution.com',
  instagram: '@octalsolution',
  facebook: '@octalsolution',
  currency: 'Rs.',
  logo_url: 'brand/mark.svg',
  payments: [
    { id: 'wallet', label: 'Mobile Wallet', note: 'Instant — wallet to wallet', bank: 'Easypaisa / JazzCash', title: 'Octal Solution', number: '0300-0000000', extra: 'Account title must match exactly' },
    { id: 'bank', label: 'Bank Transfer', note: 'IBFT / online transfer', bank: 'Meezan Bank', title: 'Octal Solution', number: 'PK00XXXX0000000000000000', extra: 'Send screenshot on WhatsApp after payment' },
  ],
  categories: CATEGORIES,
  about_team: DEFAULT_TEAM,
  site_content: DEFAULT_CONTENT,
};
