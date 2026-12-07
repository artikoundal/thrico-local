export interface DefaultEcosystemAgentItem {
  text: string;
  icon: string;
}

export interface DefaultEcosystemItem {
  tabId: string;
  tabLabel: string;
  bgClass: string;
  heading: string;
  desc: string;
  bestFor: string[];
  targetPage: string;
  agentItems: DefaultEcosystemAgentItem[];
  order: number;
}

export const ECOSYSTEM_BG_OPTIONS = [
  {
    value: 'startups-bg',
    label: 'Warm Amber (D2C)',
    preview: 'linear-gradient(135deg, #fff3e0 0%, #ffcc80 100%)',
  },
  {
    value: 'enterprise-bg',
    label: 'Sky Blue (Enterprise)',
    preview: 'linear-gradient(135deg, #e0f2fe 0%, #93c5fd 100%)',
  },
  {
    value: 'associations-bg',
    label: 'Soft Purple (Associations)',
    preview: 'linear-gradient(135deg, #f3e8ff 0%, #d8b4fe 100%)',
  },
  {
    value: 'academia-bg',
    label: 'Mint Green (Academia)',
    preview: 'linear-gradient(135deg, #dcfce7 0%, #86efac 100%)',
  },
  {
    value: 'creators-bg',
    label: 'Rose Pink (Creators)',
    preview: 'linear-gradient(135deg, #fce7f3 0%, #f9a8d4 100%)',
  },
  {
    value: 'community-builder-bg',
    label: 'Indigo Glow (Builders)',
    preview: 'linear-gradient(135deg, #e0e7ff 0%, #a5b4fc 100%)',
  },
];

export const DEFAULT_ECOSYSTEMS: DefaultEcosystemItem[] = [
  {
    tabId: 'tab-projects',
    tabLabel: 'D2C Brands',
    bgClass: 'startups-bg',
    heading: 'D2C Brands',
    desc: 'Turn one-time buyers into a loyal community. Drive repeat purchases, authentic UGC, and referrals - all in one branded space your customers keep coming back to.',
    bestFor: [
      'D2C Brands',
      'Beauty',
      'Fashion',
      'Consumer',
      'Lifestyle',
      'E-commerce',
      'Travel',
      'Wellness',
      'Fintech',
      'SaaS',
    ],
    targetPage: 'built-for/d2c-brands',
    agentItems: [
      {
        text: 'Reduce Customer Acquisition Cost (CAC)',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20062418/reduce.png',
      },
      {
        text: 'Reward User Generated Content (UGC)',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20062417/reward.png',
      },
      {
        text: 'Drive Customer Referrals',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20062417/drive.png',
      },
      {
        text: 'Boost Repeat Purchases',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20062416/boost.png',
      },
      {
        text: 'Increase Customer Lifetime Value (CLTV)',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20062416/increase.png',
      },
    ],
    order: 0,
  },
  {
    tabId: 'tab-marketing',
    tabLabel: 'Enterprise',
    bgClass: 'enterprise-bg',
    heading: 'Enterprise',
    desc: 'Unite your workforce on one platform. Boost engagement, recognition, and internal advocacy while giving real visibility into culture and retention.',
    bestFor: [
      'Technology',
      'Banking',
      'Healthcare',
      'Manufacturing',
      'Retail',
      'Telecom',
      'OEM',
      'Logistics',
    ],
    targetPage: 'built-for/enterprise',
    agentItems: [
      {
        text: 'Boost Employee Engagement',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20064710/boost-emplyoyee.png',
      },
      {
        text: 'Increase Employee Advocacy',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20064648/increase-employee.png',
      },
      {
        text: 'Reward Employee Content Sharing',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20064635/reward-employee.png',
      },
      {
        text: 'Promote Employee Wellbeing',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20064611/promote-employee.png',
      },
      {
        text: 'Reward Employee Excellence',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20064609/rewar-employe.png',
      },
    ],
    order: 1,
  },
  {
    tabId: 'tab-product-eng',
    tabLabel: 'Associations',
    bgClass: 'associations-bg',
    heading: 'Associations',
    desc: 'Keep members engaged beyond renewal season. Build a year-round community that proves the value of belonging and turns passive members into active participants.',
    bestFor: [
      'Trade & Industry',
      'Startups & Founders Network',
      'Co-Working',
      'Women Entrepreneurs',
      'Not For Profits',
    ],
    targetPage: 'built-for/associations',
    agentItems: [
      {
        text: 'Increase Member Engagement',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070253/increase-member.png',
      },
      {
        text: 'Increase Membership Value',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070248/increase-membership.png',
      },
      {
        text: 'Enable Member Networking',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070244/enable-member.png',
      },
      {
        text: 'Promote Employee Wellbeing',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070237/promote-employee-1.png',
      },
      {
        text: 'Centralize Member Communications',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070231/centralize.png',
      },
    ],
    order: 2,
  },
  {
    tabId: 'tab-it',
    tabLabel: 'Academia',
    bgClass: 'academia-bg',
    heading: 'Academia',
    desc: 'Connect students, alumni, and faculty for life. Strengthen mentorship, boost alumni giving, and create a sense of belonging that lasts well past graduation.',
    bestFor: [
      'University',
      'College',
      'Coaching',
      'Alumni',
      'Students',
      'Executive Education',
      'Faculty',
      'Mentors',
      'Recruiters',
    ],
    targetPage: 'built-for/academia',
    agentItems: [
      {
        text: 'Accelerate Students Engagement',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070943/Accelerate.png',
      },
      {
        text: 'Create Lifelong Alumni Networks',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070943/create-lifelong.png',
      },
      {
        text: 'Enable Mentorship Programs',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070942/enable-mentorship.png',
      },
      {
        text: 'Facilitate Career & Opportunity Exchange',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070942/facilitate-career.png',
      },
      {
        text: 'Strengthen Academia Branding',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070941/strengthen.png',
      },
    ],
    order: 3,
  },
  {
    tabId: 'tab-hr',
    tabLabel: 'Creators',
    bgClass: 'creators-bg',
    heading: 'Creators',
    desc: 'Own your audience, not just your followers. Give your most loyal fans a dedicated space to engage deeper — and unlock new ways to monetize beyond the algorithm.',
    bestFor: [
      'Influencers',
      'Celebrities',
      'Artists',
      'Entertainers',
      'Founders',
      'Personalities',
      'Coaches',
      'Podcasters',
      'Content Creators',
    ],
    targetPage: 'built-for/creators',
    agentItems: [
      {
        text: 'Own Your Audience Relationship',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20071546/own-relationship.png',
      },
      {
        text: 'Gamify Fan Engagement',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20071545/gamify-fan.png',
      },
      {
        text: 'Monetize Fan / Follower Engagement',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20071545/monetize.png',
      },
      {
        text: 'Reduce Social Media Platform Dependency',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20071544/reduce-1.png',
      },
      {
        text: 'Build Lasting Influence',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20071544/build-lasting.png',
      },
    ],
    order: 4,
  },
  {
    tabId: 'tab-builder',
    tabLabel: 'Community Builders',
    bgClass: 'community-builder-bg',
    heading: 'Community Builders',
    desc: 'Turn audiences into active communities. Build meaningful connections, spark ongoing conversations, and create a space where members engage, contribute, and grow together.',
    bestFor: [
      'Non Profit',
      'Volunteer',
      'Gaming',
      'Member-Based',
      'Parents',
      'Residents',
      'Local',
      'Professional Networks',
    ],
    targetPage: 'built-for/community-builders',
    agentItems: [
      {
        text: 'Increase Member Engagement',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/21071014/community-builder1.png',
      },
      {
        text: 'Foster Meaningful Conversations',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/21071013/community-builder2.png',
      },
      {
        text: 'Encourage User Generated Content (UGC)',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/21071012/community-builder3.png',
      },
      {
        text: 'Facilitate Member Collaborations',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/21071011/community-builder4.png',
      },
      {
        text: 'Provide Safe, Centrally Managed Spaces',
        icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/21071010/community-builder5.png',
      },
    ],
    order: 5,
  },
];

