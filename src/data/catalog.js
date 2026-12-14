export const WHATSAPP_NUMBER = '923492548904';
export const DISPLAY_WHATSAPP = '0349 2548904';
export const SUPPORT_EMAIL = 'support@tecvanesolutions.com';
export const INSTAGRAM_HANDLE = '@tecvane_solutions';

export const PAYMENT_METHODS = [
  { id: 'NayaPay', label: 'NayaPay', note: 'Instant Mobile Wallet' },
  { id: 'SadaPay', label: 'SadaPay', note: 'Zero-Fee Transfer' },
  { id: 'Easypaisa', label: 'Easypaisa', note: 'Nationwide Wallet' },
  { id: 'Bank Transfer', label: 'Bank Transfer', note: 'IBFT / Raast' },
];

export const HERO_QUICK_DEALS = [
  {
    id: 'adobe-cc',
    name: 'Adobe Creative Cloud',
    subtitle: 'All 20+ Apps · Win & Mac',
    price: 'From Rs. 699/mo',
    tag: 'Best Seller',
    accent: 'gold',
    delivery: 'Own Email / Ready Account',
    warranty: 'Full Subscription Warranty',
  },
  {
    id: 'microsoft-365',
    name: 'Microsoft 365',
    subtitle: 'Office Suite + 1TB OneDrive',
    price: 'Rs. 3,000/yr',
    tag: 'Featured',
    accent: 'teal',
    delivery: 'Ready Account · Yearly',
    warranty: '1-Year Replacement Warranty',
  },
  {
    id: 'windows-11-pro',
    name: 'Windows 11 Pro',
    subtitle: 'Lifetime Retail Key · 1 PC',
    price: 'Rs. 2,000',
    tag: 'Lifetime',
    accent: 'sky',
    delivery: 'Instant Digital Key',
    warranty: '1-Year Warranty',
  },
  {
    id: 'canva-pro',
    name: 'Canva Pro',
    subtitle: 'Own Email · Magic Studio AI',
    price: 'Rs. 3,000/yr',
    tag: 'Creator Fav',
    accent: 'gold',
    delivery: 'Activated on Your Email',
    warranty: '1-Year Warranty',
  },
];

export const SPOTLIGHT_PLANS = [
  {
    id: 'adobe-cc',
    name: 'Adobe Creative Cloud',
    badge: 'Best Seller',
    badgeVariant: 'gold',
    topBorderColor: '#F59E0B',
    price: 'From Rs. 699/mo',
    billingNote: 'Subscription 1–12 Months',
    summary: 'All 20+ apps Win & Mac — Photoshop, Premiere Pro, After Effects, Illustrator & Generative AI.',
    features: [
      'Full 20+ Adobe Creative Cloud desktop & mobile apps',
      'Generative Fill, Firefly AI & 100GB cloud storage',
      'Works seamlessly on Windows, macOS & Apple Silicon',
      'Flexible 1, 3, 6, or 12-month activation plans',
    ],
    ctaLabel: 'Order Adobe CC',
  },
  {
    id: 'microsoft-365',
    name: 'Microsoft 365',
    badge: 'Featured Deal',
    badgeVariant: 'teal',
    topBorderColor: '#14B8A6',
    price: 'Rs. 3,000/yr',
    billingNote: 'Ready Account · Yearly',
    summary: 'Word, Excel, PowerPoint, Outlook, Teams + 1TB OneDrive cloud storage across up to 5 devices.',
    features: [
      'Word, Excel, PowerPoint, Outlook, OneNote & Teams',
      '1TB secure OneDrive cloud storage included',
      'Use across Windows, Mac, iPad & mobile devices',
      'Official Microsoft updates & 1-year replacement guarantee',
    ],
    ctaLabel: 'Order Microsoft 365',
  },
  {
    id: 'windows-11-pro',
    name: 'Windows 11 Pro',
    badge: 'Featured Deal',
    badgeVariant: 'sky',
    topBorderColor: '#38BDF8',
    price: 'Rs. 2,000',
    billingNote: 'Lifetime Retail Key · 1 PC',
    summary: 'Genuine 25-character retail license key with official Microsoft updates & 1-year warranty.',
    features: [
      '100% genuine Microsoft Windows 11 Pro retail key',
      'Official security patches, feature updates & BitLocker',
      'Instant digital delivery via WhatsApp within minutes',
      'Backed by our 1-year replacement warranty & setup help',
    ],
    ctaLabel: 'Order Windows 11 Pro',
  },
];

export const CATALOG_CATEGORIES = [
  'All',
  'Creative Software',
  'Microsoft Office & 365',
  'Operating Systems',
];

export const CATALOG_PRODUCTS = [
  {
    id: 'windows-10-pro',
    name: 'Windows 10 Pro',
    category: 'Operating Systems',
    price: 'Rs. 1,900',
    licenseType: 'Lifetime OEM Key',
    activation: '1 PC · Instant Digital Key',
    description:
      'Clean, fast, and reliable Windows 10 Pro activation with official Microsoft security updates, Remote Desktop, and Hyper-V support.',
    highlights: ['Lifetime Activation', 'Official Updates', '1-Year Warranty'],
    badge: 'Popular OS',
    accent: 'sky',
  },
  {
    id: 'canva-pro',
    name: 'Canva Pro',
    category: 'Creative Software',
    price: 'Rs. 3,000/yr',
    licenseType: 'Own Email · Magic Studio AI',
    activation: 'Activated Directly on Your Email',
    description:
      'Unlock 100M+ premium templates, Background Remover, Brand Kits, Magic Resize, and Magic Studio AI tools on your personal email.',
    highlights: ['Own Email Invite', 'Magic Studio AI', 'Brand Kit & Resize'],
    badge: 'Best Value',
    accent: 'gold',
  },
  {
    id: 'office-pro-plus',
    name: 'Microsoft Office Pro Plus',
    category: 'Microsoft Office & 365',
    price: 'From Rs. 1,799',
    licenseType: 'Lifetime Key · 1 PC',
    activation: '2019 / 2021 / 2024 Editions',
    description:
      'One-time purchase for Word, Excel, PowerPoint, Outlook, Access, and Publisher with no recurring monthly fee.',
    highlights: ['One-Time Payment', 'Offline Desktop Apps', '1-Year Warranty'],
    badge: 'No Renewal',
    accent: 'teal',
  },
  {
    id: 'adobe-acrobat-pro',
    name: 'Adobe Acrobat Pro',
    category: 'Creative Software',
    price: 'Rs. 1,700/mo',
    licenseType: 'Official Subscription',
    activation: 'Win & Mac · Full PDF Suite',
    description:
      'Edit PDFs, convert to Word/Excel, collect e-signatures, redact sensitive data, and run OCR on scanned documents.',
    highlights: ['Edit & Sign PDFs', 'OCR & Convert', 'Cloud Sync'],
    badge: 'Pro PDF',
    accent: 'gold',
  },
  {
    id: 'capcut-pro',
    name: 'CapCut Pro',
    category: 'Creative Software',
    price: 'Rs. 1,500/mo',
    licenseType: 'Private Account',
    activation: 'Desktop, Web & Mobile Sync',
    description:
      'Dedicated private Pro account with AI auto-captions, pro transitions, 4K 60fps exports, voice isolation, and zero watermarks.',
    highlights: ['Private Account', 'No Watermark', 'AI Auto-Captions'],
    badge: 'Creator Pick',
    accent: 'teal',
  },
  {
    id: 'adobe-cc-catalog',
    name: 'Adobe Creative Cloud',
    category: 'Creative Software',
    price: 'From Rs. 699/mo',
    licenseType: 'Subscription 1–12 Months',
    activation: 'All 20+ Apps · Win & Mac',
    description:
      'Complete creative suite including Photoshop, Illustrator, Premiere Pro, After Effects, Lightroom, and Adobe Firefly AI.',
    highlights: ['20+ Adobe Apps', 'Firefly & Gen Fill', 'Win & Mac'],
    badge: 'Best Seller',
    accent: 'gold',
  },
  {
    id: 'microsoft-365-catalog',
    name: 'Microsoft 365',
    category: 'Microsoft Office & 365',
    price: 'Rs. 3,000/yr',
    licenseType: 'Ready Account · Yearly',
    activation: 'Up to 5 Devices + 1TB OneDrive',
    description:
      'Always up-to-date Office apps with real-time cloud co-authoring and 1TB encrypted OneDrive storage.',
    highlights: ['1TB OneDrive', '5 Devices', 'Official Updates'],
    badge: 'Featured Deal',
    accent: 'teal',
  },
  {
    id: 'windows-11-pro-catalog',
    name: 'Windows 11 Pro',
    category: 'Operating Systems',
    price: 'Rs. 2,000',
    licenseType: 'Lifetime Retail Key · 1 PC',
    activation: 'Instant Key + Official ISO Guide',
    description:
      'Upgrade or fresh-install Windows 11 Pro with official Microsoft activation, BitLocker encryption, and 1-year warranty.',
    highlights: ['Retail Key', 'Official Updates', '1-Year Warranty'],
    badge: 'Featured Deal',
    accent: 'sky',
  },
];

export const CRACKED_RISKS = [
  'Hidden trojans, keyloggers & crypto-miners bundled inside activators',
  'Zero cloud & AI features — no Generative Fill, Magic Studio, or OneDrive',
  'Activation breaks suddenly after routine Windows or macOS updates',
  'No customer support when projects crash before client deadlines',
];

export const GENUINE_GUARANTEE = [
  '100% official license keys & genuine subscriptions — zero cracks or patches',
  'Full cloud sync & AI tools unlocked (Firefly AI, Canva Magic Studio, OneDrive)',
  'Flexible activation on your own email or dedicated ready-to-use login',
  '7-day WhatsApp support & 1-year replacement warranty included',
];

export const ORDER_STEPS = [
  {
    step: '01',
    title: 'Choose Product',
    description:
      'Select your software license and receive an instant order reference ID (e.g. TS-482913) inside our quick checkout modal.',
    badge: 'Instant Order ID',
  },
  {
    step: '02',
    title: 'Pay Locally',
    description:
      'Send PKR effortlessly via NayaPay, SadaPay, Easypaisa, or any Pakistani Bank Transfer / Raast with zero international card fees.',
    badge: 'PKR Local Payments',
  },
  {
    step: '03',
    title: 'Get Activated',
    description:
      'Share your screenshot on WhatsApp — our team verifies payment and delivers your genuine key or activation within minutes.',
    badge: 'Delivered in Minutes',
  },
];

export const REVIEWS = [
  {
    handle: '@aoun•••6',
    tag: 'Adobe CC',
    verifiedLabel: 'Instagram Verified',
    quote:
      'Got my Adobe Creative Cloud subscription activated smoothly on my MacBook. Photoshop Generative Fill and Premiere Pro work flawlessly at a fraction of the official USD price.',
    meta: 'Lahore · Adobe Creative Cloud',
  },
  {
    handle: '@just•••n',
    tag: 'Late-Night Support',
    verifiedLabel: 'Instagram Verified',
    quote:
      'Messaged them past midnight before an urgent client submission and still got an instant reply on WhatsApp. Guided me through activation step by step in under 10 minutes.',
    meta: 'Karachi · Priority Support',
  },
  {
    handle: '@hass•••6',
    tag: 'Apple M1 Pro',
    verifiedLabel: 'Instagram Verified',
    quote:
      'Was worried about compatibility on my Apple M1 Pro MacBook, but Tecvane set up genuine Creative Cloud apps running natively on Apple Silicon without any crashes.',
    meta: 'Islamabad · Creative Suite',
  },
  {
    handle: '@shoa•••2',
    tag: 'Verified Buyer',
    verifiedLabel: 'Instagram Verified',
    quote:
      'Purchased Windows 11 Pro and Microsoft 365 for both my work laptops via NayaPay. Clean genuine keys, instant delivery, and 1TB OneDrive activated right away.',
    meta: 'Rawalpindi · Repeat Customer',
  },
];

export const FAQS = [
  {
    question: 'Are all software licenses and subscriptions 100% genuine?',
    answer:
      'Yes. Every key and subscription from Tecvane Solutions is officially sourced and activates directly through Microsoft, Adobe, or Canva servers. We never sell cracked software, KMS activators, or patched installers.',
  },
  {
    question: 'What is the difference between "Own Email" and "Ready Account"?',
    answer:
      'With "Own Email" (such as Canva Pro or select Adobe CC plans), we send an official activation or team invite directly to your personal email address. With "Ready Account" (such as Microsoft 365 or CapCut Pro), you receive a fresh, dedicated login with your own credentials that you can start using immediately.',
  },
  {
    question: 'How do I place an order and pay in PKR?',
    answer:
      'Click any "Order Now" button on our site to get an instant Order ID (TS-XXXXXX), pick your preferred local payment method (NayaPay, SadaPay, Easypaisa, or Bank Transfer), and click "Send Order on WhatsApp". Our team will reply immediately with account details to complete your payment.',
  },
  {
    question: 'How fast is delivery after payment?',
    answer:
      'Most digital license keys and ready accounts are delivered within 5 to 15 minutes during active hours, and our 7-day WhatsApp support team handles late-night orders as fast as possible.',
  },
  {
    question: 'What does your 1-Year Warranty & refund policy cover?',
    answer:
      'Every license includes our 1-year replacement warranty. If an activation ever faces an unexpected issue during the covered period, our support team troubleshoots and replaces it promptly at no extra cost. If we are unable to activate a product on your system, you receive a full PKR refund.',
  },
];
