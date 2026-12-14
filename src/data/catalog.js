export const WHATSAPP_NUMBER = '923000000000';
export const DISPLAY_WHATSAPP = '+92 300 0000000';
export const SUPPORT_EMAIL = 'support@novakey-demo.example';
export const INSTAGRAM_HANDLE = '@novakey.demo';

export const PAYMENT_METHODS = [
  { id: 'Mobile Wallet', label: 'Mobile Wallet', note: 'Instant Wallet Pay' },
  { id: 'Bank Transfer', label: 'Bank Transfer', note: 'Direct IBFT / Wire' },
  { id: 'Card', label: 'Card', note: 'Debit / Credit Card' },
];

export const HERO_QUICK_DEALS = [
  {
    id: 'designsuite-pro',
    name: 'DesignSuite Pro',
    subtitle: 'All-in-one creative studio apps for Windows & Mac.',
    price: '$9/mo',
    tag: 'Best Seller',
    accent: 'gold',
    delivery: 'Subscription · 1–12 Months',
    warranty: 'Full Subscription Warranty',
  },
  {
    id: 'cloudoffice-365',
    name: 'CloudOffice 365',
    subtitle: 'Cloud docs, spreadsheets, slides, mail & 1TB storage.',
    price: '$29/yr',
    tag: 'Featured Deal',
    accent: 'teal',
    delivery: 'Ready Account · Yearly',
    warranty: '1-Year Replacement Warranty',
  },
  {
    id: 'os-pro-workstation',
    name: 'OS Pro Workstation',
    subtitle: 'Genuine workstation OS license with official updates.',
    price: '$19',
    tag: 'Featured Deal',
    accent: 'sky',
    delivery: 'Lifetime Key · 1 PC',
    warranty: '1-Year Warranty',
  },
  {
    id: 'canvasmagic-pro',
    name: 'CanvasMagic Pro',
    subtitle: 'AI design templates and one-click background tools.',
    price: '$25/yr',
    tag: 'Plan',
    accent: 'gold',
    delivery: 'Own Email · Yearly',
    warranty: '1-Year Warranty',
  },
];

export const SPOTLIGHT_PLANS = [
  {
    id: 'designsuite-pro',
    name: 'DesignSuite Pro',
    badge: 'Best Seller',
    badgeVariant: 'gold',
    topBorderColor: '#F59E0B',
    price: '$9/mo',
    billingNote: 'Subscription · 1–12 Months',
    summary: 'All-in-one creative studio apps for Windows & Mac.',
    features: [
      'Complete creative design, photo, vector & motion tools',
      'AI-assisted smart fill, smart layers & cloud asset sync',
      'Works smoothly across desktop & modern workstation setups',
      'Flexible 1, 3, 6, or 12-month subscription options',
    ],
    ctaLabel: 'Order DesignSuite Pro',
  },
  {
    id: 'cloudoffice-365',
    name: 'CloudOffice 365',
    badge: 'Featured Deal',
    badgeVariant: 'teal',
    topBorderColor: '#14B8A6',
    price: '$29/yr',
    billingNote: 'Ready Account · Yearly',
    summary: 'Cloud docs, spreadsheets, slides, mail & 1TB storage.',
    features: [
      'Docs, spreadsheets, presentations, team mail & chat',
      '1TB encrypted cloud drive included for backups',
      'Sign in on up to 5 desktops, tablets, or phones',
      'Official updates & 1-year replacement guarantee',
    ],
    ctaLabel: 'Order CloudOffice 365',
  },
  {
    id: 'os-pro-workstation',
    name: 'OS Pro Workstation',
    badge: 'Featured Deal',
    badgeVariant: 'sky',
    topBorderColor: '#38BDF8',
    price: '$19',
    billingNote: 'Lifetime Key · 1 PC',
    summary: 'Genuine workstation OS license with official updates.',
    features: [
      '100% genuine 25-character workstation license key',
      'Official security patches, remote desktop & drive encryption',
      'Instant digital delivery via WhatsApp within minutes',
      'Backed by our 1-year replacement warranty & setup help',
    ],
    ctaLabel: 'Order OS Pro Workstation',
  },
];

export const CATALOG_CATEGORIES = [
  'All',
  'Creative Software',
  'Office & Productivity',
  'Operating Systems',
];

export const CATALOG_PRODUCTS = [
  {
    id: 'os-standard-edition',
    name: 'OS Standard Edition',
    category: 'Operating Systems',
    price: '$15',
    licenseType: 'Lifetime Key · 1 PC',
    activation: '1 PC · Instant Digital Key',
    description: 'Clean OS license with instant activation.',
    highlights: ['Lifetime Activation', 'Official Updates', '1-Year Warranty'],
    badge: 'Popular',
    accent: 'sky',
  },
  {
    id: 'canvasmagic-pro',
    name: 'CanvasMagic Pro',
    category: 'Creative Software',
    price: '$25/yr',
    licenseType: 'Own Email · Yearly',
    activation: 'Activated Directly on Your Email',
    description: 'AI design templates and one-click background tools.',
    highlights: ['Own Email Invite', 'AI Templates', 'Brand Kits'],
    badge: 'Plan',
    accent: 'gold',
  },
  {
    id: 'office-desktop-plus',
    name: 'Office Desktop Plus',
    category: 'Office & Productivity',
    price: '$18',
    licenseType: 'Lifetime Key · 1 PC',
    activation: 'One-Time Desktop Suite',
    description: 'One-time desktop productivity suite.',
    highlights: ['One-Time Payment', 'Offline Desktop Apps', '1-Year Warranty'],
    badge: 'Key',
    accent: 'teal',
  },
  {
    id: 'docsign-pdf-pro',
    name: 'DocSign PDF Pro',
    category: 'Creative Software',
    price: '$14/mo',
    licenseType: 'Subscription · Monthly',
    activation: 'Desktop & Web · Full PDF Suite',
    description: 'Edit, convert, e-sign, and protect PDF files.',
    highlights: ['Edit & E-Sign', 'OCR & Convert', 'Cloud Sync'],
    badge: 'Plan',
    accent: 'gold',
  },
  {
    id: 'videocut-studio',
    name: 'VideoCut Studio',
    category: 'Creative Software',
    price: '$12/mo',
    licenseType: 'Private Account · Monthly',
    activation: 'Desktop, Web & Mobile Sync',
    description: 'Pro video effects, transitions, and AI editing.',
    highlights: ['Private Account', 'No Watermark', 'AI Auto-Captions'],
    badge: 'Plan',
    accent: 'teal',
  },
  {
    id: 'designsuite-pro-catalog',
    name: 'DesignSuite Pro',
    category: 'Creative Software',
    price: '$9/mo',
    licenseType: 'Subscription · 1–12 Months',
    activation: 'Desktop & Cloud Creative Suite',
    description: 'All-in-one creative studio apps for Windows & Mac.',
    highlights: ['Full Studio Apps', 'AI Smart Tools', '1–12 Months'],
    badge: 'Best Seller',
    accent: 'gold',
  },
  {
    id: 'cloudoffice-365-catalog',
    name: 'CloudOffice 365',
    category: 'Office & Productivity',
    price: '$29/yr',
    licenseType: 'Ready Account · Yearly',
    activation: 'Up to 5 Devices + 1TB Storage',
    description: 'Cloud docs, spreadsheets, slides, mail & 1TB storage.',
    highlights: ['1TB Cloud Drive', '5 Devices', 'Official Updates'],
    badge: 'Featured Deal',
    accent: 'teal',
  },
  {
    id: 'os-pro-workstation-catalog',
    name: 'OS Pro Workstation',
    category: 'Operating Systems',
    price: '$19',
    licenseType: 'Lifetime Key · 1 PC',
    activation: 'Instant Key + Setup Guide',
    description: 'Genuine workstation OS license with official updates.',
    highlights: ['Workstation Key', 'Official Updates', '1-Year Warranty'],
    badge: 'Featured Deal',
    accent: 'sky',
  },
];

export const CRACKED_RISKS = [
  'Hidden malware, keyloggers & background miners inside unofficial activators',
  'Zero cloud & AI features — no smart fill, cloud templates, or drive sync',
  'Activation breaks suddenly after routine operating system updates',
  'No customer support when projects crash before client deadlines',
];

export const GENUINE_GUARANTEE = [
  '100% official license keys & genuine subscriptions — zero cracks or patches',
  'Full cloud sync & AI tools unlocked across every supported app',
  'Flexible activation on your own email or dedicated ready-to-use login',
  '7-day WhatsApp support & 1-year replacement warranty included',
];

export const ORDER_STEPS = [
  {
    step: '01',
    title: 'Choose Product',
    description:
      'Select your software license and receive an instant demo order reference ID (e.g. NK-482913) inside our quick checkout modal.',
    badge: 'Instant Order ID',
  },
  {
    step: '02',
    title: 'Pay Locally',
    description:
      'Complete checkout effortlessly using Mobile Wallet, Bank Transfer, or Card with transparent flat pricing and zero hidden fees.',
    badge: 'Flexible Payments',
  },
  {
    step: '03',
    title: 'Get Activated',
    description:
      'Share your order summary on WhatsApp — our team verifies payment and delivers your genuine key or activation within minutes.',
    badge: 'Delivered in Minutes',
  },
];

export const REVIEWS = [
  {
    handle: '@alex_m',
    tag: 'DesignSuite Pro',
    verifiedLabel: 'Verified Demo Buyer',
    quote:
      'Activated DesignSuite Pro on my studio laptop in under ten minutes. All creative apps, cloud presets, and AI export features run without a hitch.',
    meta: 'Demo City · DesignSuite Pro',
  },
  {
    handle: '@sara_k',
    tag: 'Late-Night Support',
    verifiedLabel: 'Verified Demo Buyer',
    quote:
      'Reached out late at night before a client pitch and NovaKey Digital responded right away on WhatsApp. Super clear activation instructions.',
    meta: 'Demo Metro · Priority Support',
  },
  {
    handle: '@dev_studio',
    tag: 'Team Licenses',
    verifiedLabel: 'Verified Demo Buyer',
    quote:
      'Ordered CloudOffice 365 and OS Pro Workstation seats for our small dev team. Clean license keys, instant delivery, and smooth invoice billing.',
    meta: 'Agency Workspace · Bulk Order',
  },
  {
    handle: '@omar_r',
    tag: 'Verified Buyer',
    verifiedLabel: 'Verified Demo Buyer',
    quote:
      'Switched from unreliable patches to CanvasMagic Pro and VideoCut Studio here. Own-email activation worked instantly and support was top notch.',
    meta: 'Repeat Customer · Creator Bundle',
  },
];

export const FAQS = [
  {
    question: 'Are all software licenses and subscriptions on NovaKey Digital genuine?',
    answer:
      'Yes. In this NovaKey Digital demo storefront, every key and subscription represents an official server-activated license. We never distribute cracked software, keygens, or patched installers.',
  },
  {
    question: 'What is the difference between "Own Email" and "Ready Account"?',
    answer:
      'With "Own Email" (such as CanvasMagic Pro), activation or a team invite is linked directly to your personal email address. With "Ready Account" (such as CloudOffice 365 or VideoCut Studio), you receive fresh dedicated credentials ready for immediate login.',
  },
  {
    question: 'How do I place an order and pay?',
    answer:
      'Click any "Order Now" button to generate an instant Order ID (NK-XXXXXX), choose Mobile Wallet, Bank Transfer, or Card, and click "Send Order on WhatsApp" to submit your formatted demo order.',
  },
  {
    question: 'How fast is delivery after payment?',
    answer:
      'Most digital license keys and ready accounts are delivered within 5 to 15 minutes during active hours, supported 7 days a week via WhatsApp.',
  },
  {
    question: 'What does your 1-Year Warranty & refund policy cover?',
    answer:
      'Every license includes our 1-year replacement warranty. If an activation encounters any unexpected issue during the covered period, NovaKey Digital troubleshoots or replaces it promptly at no extra cost.',
  },
];
