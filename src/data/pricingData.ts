export const BOOK_DEMO_URL = 'https://thrico.com/book-a-demo/';

export const REGION_OPTIONS = [
  { value: 'INR', label: 'India (₹)' },
  { value: 'USD', label: 'USA ($)' },
  { value: 'AED', label: 'UAE (د.إ)' },
];

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Build your first community of up to 500 members.',
    highlighted: false,
    badge: null,
    prices: {
      INR: { monthly: '₹ 8,500', yearly: '₹ 7,650' },
      USD: { monthly: '$89', yearly: '$80' },
      AED: { monthly: 'AED 325', yearly: 'AED 292' },
    },
    stats: [
      { label: 'MEMBERS', value: 'Up to 500' },
      { label: 'STORAGE', value: '200 GB' },
      { label: 'ADMINS', value: '2 admins' },
      { label: 'APPS', value: 'Web · iOS · Android' },
    ],
    features: [
      'All 30+ core modules',
      'Customer-community webinars',
      '72h ticket TAT',
      'Add-ons available',
    ],
    ctaLabel: 'Choose Starter',
    ctaClassName: 'thrico-btns',
  },
  {
    id: 'growth',
    name: 'Growth',
    description: 'For communities scaling past 500 active members.',
    highlighted: true,
    badge: 'Most Popular',
    prices: {
      INR: { monthly: '₹ 19,000', yearly: '₹ 17,100' },
      USD: { monthly: '$199', yearly: '$179' },
      AED: { monthly: 'AED 730', yearly: 'AED 657' },
    },
    stats: [
      { label: 'MEMBERS', value: 'Up to 5,000' },
      { label: 'STORAGE', value: '500 GB' },
      { label: 'ADMINS', value: '5 admins' },
      { label: 'APPS', value: 'Web · iOS · Android' },
    ],
    features: [
      'Everything in Starter',
      'Custom domain',
      'Dedicated onboarding',
      'Quarterly strategy calls',
      'Beta-feature priority',
      '48h ticket TAT',
    ],
    ctaLabel: 'Choose Growth',
    ctaClassName: 'thp-btn thp-btn-light',
  },
  {
    id: 'thrive',
    name: 'Thrive',
    description: 'For multi-chapter networks with complex needs.',
    highlighted: false,
    badge: null,
    prices: {
      INR: { monthly: '₹ 48,000', yearly: '₹ 43,200' },
      USD: { monthly: '$499', yearly: '$449' },
      AED: { monthly: 'AED 1,850', yearly: 'AED 1,665' },
    },
    stats: [
      { label: 'MEMBERS', value: 'Up to 25,000' },
      { label: 'STORAGE', value: '1 TB' },
      { label: 'ADMINS', value: '10 admins' },
      { label: 'APPS', value: 'Web · iOS · Android' },
    ],
    features: [
      'Everything in Growth',
      'Dedicated success manager',
      'Monthly strategy calls',
      'Priority email + tech support',
      '24h ticket TAT',
    ],
    ctaLabel: 'Choose Thrive',
    ctaClassName: 'thrico-btns',
  },
  {
    id: 'custom',
    name: 'Custom',
    description: 'Enterprise. White-label apps. Source-code licensing.',
    highlighted: false,
    badge: null,
    staticPrice: 'Talk to sales',
    staticBillingInfo: 'Custom build · annual contract',
    stats: [
      { label: 'MEMBERS', value: 'Talk to sales' },
      { label: 'STORAGE', value: 'Talk to sales' },
      { label: 'ADMINS', value: 'Talk to sales' },
      { label: 'APPS', value: 'Talk to sales' },
    ],
    features: [
      'Branded iOS + Android apps',
      'SDK for ad-performance tracking',
      'Dedicated infrastructure',
      '4h ticket TAT',
      'Source-code licensing available',
    ],
    ctaLabel: 'Contact Sales',
    ctaClassName: 'thrico-btns',
  },
];

export const ADDON_BASE_ROWS = [
  {
    name: 'Extra Storage (GB)',
    USD: '$12.5/mo per 50 GB',
    INR: 'R 1,200/ mo per 50 GB',
    AED: 'AED 55/ mo per 50 GB',
  },
  {
    name: 'Extra Admins',
    USD: '$5/mo per admin',
    INR: 'R 475/ mo per admin',
    AED: 'AED 20/ mo per admin',
  },
  {
    name: 'Extra Members',
    USD: '$5/mo per 100 members',
    INR: 'R 475/ mo per 100 members',
    AED: 'AED 20/ mo per 100 members',
  },
];

export const EMAIL_PACKAGE_ROWS = [
  {
    name: 'Email package 1',
    USD: '$25 per 10k emails',
    INR: 'R 2,375 per 10k emails',
    AED: 'AED 92 per 10k emails',
  },
  {
    name: 'Email package 2',
    USD: '$110 per 50k emails',
    INR: 'R 10,450 per 50K emails',
    AED: 'AED 400 per 50K emails',
  },
  {
    name: 'Email package 3',
    USD: '$200 per 200K emails',
    INR: 'R 19,000 per 200K emails',
    AED: 'AED 750 per 200K emails',
  },
  {
    name: 'Email package 4',
    USD: '$900 per 500K emails',
    INR: 'R 85,500 per 500K emails',
    AED: 'AED 3500 per 500K emails',
  },
];

export const COMPARISON_SECTIONS = [
  {
    number: '01',
    title: 'Context',
    rows: [
      { label: 'Sign-up', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Member profiles & Directory', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Brand Data', values: ['✓', '✓', '✓', '✓'] },
      { label: 'FAQs per module', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Thrico SaaS web app - member/ user', values: ['✓', '✓', '✓', 'Custom'] },
      { label: 'Thrico SaaS mobile app - member / user', values: ['✓', '✓', '✓', 'Custom'] },
    ],
  },
  {
    number: '02',
    title: 'Content',
    rows: [
      { label: 'Feed', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Stories', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Moments (i.e. Reels, Videos)', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Media Gallery', values: ['✓', '✓', '✓', '✓'] },
    ],
  },
  {
    number: '03',
    title: 'Conversations',
    rows: [
      { label: 'Chat', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Forums', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Polls', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Surveys (Internal + External Link)', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Celebrate', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Birthdays', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Feedback', values: ['✓', '✓', '✓', '✓'] },
    ],
  },
  {
    number: '04',
    title: 'Collaborations',
    rows: [
      { label: 'Opportunities', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Jobs', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Mentorship', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Sponsors', values: ['✓', '✓', '✓', '✓'] },
    ],
  },
  {
    number: '05',
    title: 'Communities',
    rows: [
      { label: 'Connections (Network)', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Communities', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Events', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Wall of Fame / Spotlight', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Refer & Earn', values: ['✓', '✓', '✓', '✓'] },
    ],
  },
  {
    number: '06',
    title: 'Commerce',
    rows: [
      { label: 'Offers', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Listings', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Shop', values: ['✓', '✓', '✓', '✓'] },
    ],
  },
  {
    number: '07',
    title: 'Coins & Gamification',
    rows: [
      { label: 'Gamification', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Points & Badges', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Coins', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Rewards', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Impact Score', values: ['✓', '✓', '✓', '✓'] },
    ],
  },
  {
    number: '08',
    title: 'Confidentiality',
    rows: [
      { label: 'Account Settings', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Privacy Center', values: ['✓', '✓', '✓', '✓'] },
    ],
  },
  {
    number: '09',
    title: 'Care Console',
    rows: [
      { label: 'Admin Portal', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Roles based access', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Dashboard', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Modules (Switch on/off)', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Community Engine', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Content Engine', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Gamification Engine', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Communication Engine', values: ['✓', '✓', '✓', '✓'] },
      { label: '- In app notifications', indent: true, values: ['✓', '✓', '✓', '✓'] },
      { label: '- Email', indent: true, values: ['✓', '✓', '✓', '✓'] },
      { label: '- Whatsapp', indent: true, values: ['SOON', 'SOON', 'SOON', 'SOON'] },
      { label: 'Colour Themes/ Branding', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Custom Domain', values: ['-', '✓', '✓', '✓'] },
      { label: 'Website Builder', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Integration', values: ['✓', '✓', '✓', '✓'] },
    ],
  },
  {
    number: '10',
    title: 'Branded Mobile App',
    rows: [
      { label: 'Custom branded iOS and Android apps', values: ['-', '-', '-', 'Talk to sales'] },
      { label: 'Customised app builder services', values: ['-', '-', '-', 'Talk to sales'] },
      { label: 'Mobile push notification manager', values: ['-', '-', '-', 'Talk to sales'] },
      { label: 'Branded iOS and Android app store listings', values: ['-', '-', '-', 'Talk to sales'] },
      { label: 'SDK for ad-performance tracking', values: ['-', '-', '-', 'Talk to sales'] },
    ],
  },
  {
    number: '11',
    title: 'Integrations',
    rows: [
      { label: 'Shopify', values: ['✓', '✓', '✓', '✓'] },
      { label: 'WooCommerce', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Custom E-commerce', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Salesforce CRM', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Zoho CRM', values: ['✓', '✓', '✓', '✓'] },
      { label: 'ODOO', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Vtiger CRM', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Workday', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Oracle Cloud HCM', values: ['✓', '✓', '✓', '✓'] },
      { label: 'SAP SuccessFactors', values: ['✓', '✓', '✓', '✓'] },
      { label: 'DarwinBox', values: ['✓', '✓', '✓', '✓'] },
      { label: 'greyHR', values: ['✓', '✓', '✓', '✓'] },
      { label: 'People Strong', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Keka', values: ['✓', '✓', '✓', '✓'] },
    ],
  },
  {
    number: '12',
    title: 'Social links',
    rows: [
      { label: 'Instagram', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Linkedin', values: ['✓', '✓', '✓', '✓'] },
    ],
  },
  {
    number: '13',
    title: 'Support',
    rows: [
      { label: 'Access to Thrico customer community webinars & events', values: ['✓', '✓', '✓', '✓'] },
      { label: 'Customer service tickets', values: ['72 hours TAT', '48 hours TAT', '24 hours TAT', '4 hours TAT'] },
      { label: 'Priority email support', values: ['-', '-', '✓', '✓'] },
      { label: 'Priority technical support', values: ['-', '-', '✓', '✓'] },
      { label: 'Priority access to Beta features', values: ['-', '✓', '✓', '✓'] },
    ],
  },
  {
    number: '14',
    title: 'Services',
    rows: [
      { label: 'Dedicated onboarding', values: ['-', '✓', '✓', '✓'] },
      { label: 'Dedicated success manager', values: ['-', '-', '✓', '✓'] },
      { label: 'Monthly strategy calls', values: ['-', '-', '✓', '✓'] },
      { label: 'Quarterly strategy calls', values: ['-', '✓', '✓', '✓'] },
    ],
  },
];

export const PRICING_FAQS = [
  {
    question: 'Can I upgrade myself or my entire Workspace?',
    answer: 'To upgrade Thrive, you need to upgrade your entire Workspace.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, PayPal, and wire transfers.',
  },
  {
    question: 'What is your refund policy?',
    answer: 'We offer a 30-day money-back guarantee.',
  },
  {
    question: 'How am I billed when I add users?',
    answer: "You'll be billed a prorated amount for the current billing cycle.",
  },
  {
    question: 'What if I have multiple Workspaces?',
    answer: 'Each Workspace is billed separately.',
  },
  {
    question: 'What happens if I cancel?',
    answer: 'Your Workspace will move to the free plan after the billing cycle ends.',
  },
];

