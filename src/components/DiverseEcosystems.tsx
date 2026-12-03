'use client';

import React, { useState } from 'react';

const ecosystems = [
  {
    id: 'tab-projects',
    tabLabel: 'D2C Brands',
    bgClass: 'startups-bg',
    heading: 'D2C Brands',
    desc: 'Turn one-time buyers into a loyal community. Drive repeat purchases, authentic UGC, and referrals - all in one branded space your customers keep coming back to.',
    bestFor: ['D2C Brands', 'Beauty', 'Fashion', 'Consumer', 'Lifestyle', 'E-commerce', 'Travel', 'Wellness', 'Fintech', 'SaaS'],
    targetPage: 'built-for/d2c-brands',
    agentItems: [
      { text: 'Reduce Customer Acquisition Cost (CAC)', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20062418/reduce.png' },
      { text: 'Reward User Generated Content (UGC)', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20062417/reward.png' },
      { text: 'Drive Customer Referrals', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20062417/drive.png' },
      { text: 'Boost Repeat Purchases', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20062416/boost.png' },
      { text: 'Increase Customer Lifetime Value (CLTV)', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20062416/increase.png' },
    ],
  },
  {
    id: 'tab-marketing',
    tabLabel: 'Enterprise',
    bgClass: 'enterprise-bg',
    heading: 'Enterprise',
    desc: 'Unite your workforce on one platform. Boost engagement, recognition, and internal advocacy while giving real visibility into culture and retention.',
    bestFor: ['Technology', 'Banking', 'Healthcare', 'Manufacturing', 'Retail', 'Telecom', 'OEM', 'Logistics'],
    targetPage: 'built-for/enterprise',
    agentItems: [
      { text: 'Boost Employee Engagement', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20064710/boost-emplyoyee.png' },
      { text: 'Increase Employee Advocacy', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20064648/increase-employee.png' },
      { text: 'Reward Employee Content Sharing', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20064635/reward-employee.png' },
      { text: 'Promote Employee Wellbeing', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20064611/promote-employee.png' },
      { text: 'Reward Employee Excellence', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20064609/rewar-employe.png' },
    ],
  },
  {
    id: 'tab-product-eng',
    tabLabel: 'Associations',
    bgClass: 'associations-bg',
    heading: 'Associations',
    desc: 'Keep members engaged beyond renewal season. Build a year-round community that proves the value of belonging and turns passive members into active participants.',
    bestFor: ['Trade & Industry', 'Startups & Founders Network', 'Co-Working', 'Women Entrepreneurs', 'Not For Profits'],
    targetPage: 'built-for/associations',
    agentItems: [
      { text: 'Increase Member Engagement', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070253/increase-member.png' },
      { text: 'Increase Membership Value', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070248/increase-membership.png' },
      { text: 'Enable Member Networking', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070244/enable-member.png' },
      { text: 'Promote Employee Wellbeing', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070237/promote-employee-1.png' },
      { text: 'Centralize Member Communications', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070231/centralize.png' },
    ],
  },
  {
    id: 'tab-it',
    tabLabel: 'Academia',
    bgClass: 'academia-bg',
    heading: 'Academia',
    desc: 'Connect students, alumni, and faculty for life. Strengthen mentorship, boost alumni giving, and create a sense of belonging that lasts well past graduation.',
    bestFor: ['University', 'College', 'Coaching', 'Alumni', 'Students', 'Executive Education', 'Faculty', 'Mentors', 'Recruiters'],
    targetPage: 'built-for/academia',
    agentItems: [
      { text: 'Accelerate Students Engagement', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070943/Accelerate.png' },
      { text: 'Create Lifelong Alumni Networks', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070943/create-lifelong.png' },
      { text: 'Enable Mentorship Programs', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070942/enable-mentorship.png' },
      { text: 'Facilitate Career & Opportunity Exchange', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070942/facilitate-career.png' },
      { text: 'Strengthen Academia Branding', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20070941/strengthen.png' },
    ],
  },
  {
    id: 'tab-hr',
    tabLabel: 'Creators',
    bgClass: 'creators-bg',
    heading: 'Creators',
    desc: 'Own your audience, not just your followers. Give your most loyal fans a dedicated space to engage deeper — and unlock new ways to monetize beyond the algorithm.',
    bestFor: ['Influencers', 'Celebrities', 'Artists', 'Entertainers', 'Founders', 'Personalities', 'Coaches', 'Podcasters', 'Content Creators'],
    targetPage: 'built-for/creators',
    agentItems: [
      { text: 'Own Your Audience Relationship', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20071546/own-relationship.png' },
      { text: 'Gamify Fan Engagement', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20071545/gamify-fan.png' },
      { text: 'Monetize Fan / Follower Engagement', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20071545/monetize.png' },
      { text: 'Reduce Social Media Platform Dependency', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20071544/reduce-1.png' },
      { text: 'Build Lasting Influence', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/20071544/build-lasting.png' },
    ],
  },
  {
    id: 'tab-builder',
    tabLabel: 'Community Builders',
    bgClass: 'community-builder-bg',
    heading: 'Community Builders',
    desc: 'Turn audiences into active communities. Build meaningful connections, spark ongoing conversations, and create a space where members engage, contribute, and grow together.',
    bestFor: ['Non Profit', 'Volunteer', 'Gaming', 'Member-Based', 'Parents', 'Residents', 'Local', 'Professional Networks'],
    targetPage: 'built-for/community-builders',
    agentItems: [
      { text: 'Increase Member Engagement', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/21071014/community-builder1.png' },
      { text: 'Foster Meaningful Conversations', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/21071013/community-builder2.png' },
      { text: 'Encourage User Generated Content (UGC)', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/21071012/community-builder3.png' },
      { text: 'Facilitate Member Collaborations', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/21071011/community-builder4.png' },
      { text: 'Provide Safe, Centrally Managed Spaces', icon: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/21071010/community-builder5.png' },
    ],
  },
];

export default function DiverseEcosystems({ setCurrentPage }) {
  const [activeTabId, setActiveTabId] = useState('tab-projects');
  const currentTab = ecosystems.find((e) => e.id === activeTabId) || ecosystems[0];

  return (
    <section className="tab-sections top-space bottom-space" id="diverse-ecosystems">
      <section className="ai-solutions-page">
        <div className="enterprise-heading-box">
          <h2 className="enterprise-title-main">Serving Diverse Community Ecosystems</h2>
          <p className="enterprise-description-text">
            Thrico powers brands and community builders building at the intersection of culture, content, community and commerce.
          </p>
        </div>

        <div className="services-tabs">
          {ecosystems.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`ai-solutions-tab ${activeTabId === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTabId(tab.id)}
            >
              {tab.tabLabel}
            </button>
          ))}
        </div>

        <div className={`ai-solutions-card ai-solutions-tab-pane active ${currentTab.bgClass}`} id={currentTab.id}>
          <div className="ai-solutions-card-left">
            <h2 className="ai-solutions-heading">{currentTab.heading}</h2>
            <p className="ai-solutions-desc">{currentTab.desc}</p>

            <div className="best-for-section">
              <div className="best-for-label">Best For</div>
              <ul className="best-for-list">
                {currentTab.bestFor.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <a
              className="thrico-btns align-self-start"
              href={`/${currentTab.targetPage}`}
              onClick={(e) => {
                if (setCurrentPage) {
                  e.preventDefault();
                  setCurrentPage(currentTab.targetPage);
                }
              }}
            >
              Explore More
            </a>
          </div>

          <div className="ai-solutions-card-right">
            <div className="ai-solutions-agent-list">
              {currentTab.agentItems.map((agent, aIdx) => (
                <div key={aIdx} className="ai-solutions-agent-item">
                  <img src={agent.icon} alt="Icon" />
                  <p>{agent.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}

