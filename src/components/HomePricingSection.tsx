'use client';

import React, { useState } from 'react';

const PRICING_PLANS = [
  {
    name: 'Starter',
    desc: 'Build your first community of up to 500 members.',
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
    ctaText: 'Choose Starter',
    ctaClass: 'thrico-btns',
    highlighted: false,
    external: false,
  },
  {
    name: 'Growth',
    badge: 'Most Popular',
    desc: 'For communities scaling past 500 active members.',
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
    ctaText: 'Choose Growth',
    ctaClass: 'thp-btn thp-btn-light',
    highlighted: true,
    external: true,
    externalHref: 'https://accounts.thrico.com/sign-up',
  },
  {
    name: 'Thrive',
    desc: 'For multi-chapter networks with complex needs.',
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
    ctaText: 'Choose Thrive',
    ctaClass: 'thrico-btns',
    highlighted: false,
    external: false,
  },
  {
    name: 'Custom',
    desc: 'Enterprise. White-label apps. Source-code licensing.',
    customPriceTitle: 'Talk to sales',
    customBillingInfo: 'Custom build · annual contract',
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
    ctaText: 'Contact Sales',
    ctaClass: 'thrico-btns',
    highlighted: false,
    external: false,
  },
];

function PlanCheckIcon({ highlighted }) {
  if (highlighted) {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect width="16" height="16" rx="8" fill="#dbeafe" />
        <path
          d="M11.3333 5.5L6.49999 10.3333L4 7.83333"
          stroke="#2766FF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M10 3L4.5 8.5L2 6"
        stroke="#555"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HomePricingSection({ setCurrentPage }) {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [region, setRegion] = useState('INR');

  const handlePlanNav = (e) => {
    if (setCurrentPage) {
      e.preventDefault();
      setCurrentPage('contact-us');
    }
  };

  return (
    <section className="home-pricing-section bottom-space" id="home-pricing">
      <div className="thp-pricing-container">
        <div className="compounding-sec-header">
          <div className="enterprise-heading-box">
            <h2 className="enterprise-title-main">
              Build Thriving Communities with
              <br className="d-none d-md-inline" /> Thrico plan that suits your goals
            </h2>
            <p className="enterprise-description-text">
              No credit card required. You may cancel at any time.
            </p>
          </div>
        </div>

        <div className="thp-pricing-header">
          <div className="thp-billing-toggle-wrapper">
            <div className="thp-billing-indicator">
              <div className="thp-status-dot" />
              Billing
            </div>
            <div className="thp-billing-toggle">
              <button
                type="button"
                id="thp-btn-monthly"
                className={`thp-toggle-btn thp-btn-monthly${billingCycle === 'monthly' ? ' thp-active' : ''}`}
                onClick={() => setBillingCycle('monthly')}
              >
                Monthly
              </button>
              <button
                type="button"
                id="thp-btn-yearly"
                className={`thp-toggle-btn thp-btn-yearly${billingCycle === 'yearly' ? ' thp-active' : ''}`}
                onClick={() => setBillingCycle('yearly')}
              >
                Yearly <span className="thp-save-badge">Save 10%</span>
              </button>
            </div>
          </div>

          <select
            className="thp-region-selector"
            id="thp-region-select"
            aria-label="Select currency region"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
          >
            <option value="INR">India (&#8377;)</option>
            <option value="USD">USA ($)</option>
            <option value="AED">UAE (&#1583;.&#1573;)</option>
          </select>
        </div>

        <div className="thp-pricing-grid">
          {PRICING_PLANS.map((plan) => {
            const displayPrice = plan.customPriceTitle
              ? plan.customPriceTitle
              : plan.prices[region]?.[billingCycle] || plan.prices.INR.monthly;
            const billingText = plan.customBillingInfo
              ? plan.customBillingInfo
              : billingCycle === 'yearly'
                ? '/ month · billed yearly'
                : '/ month';

            return (
              <div
                key={plan.name}
                className={`thp-pricing-card${plan.highlighted ? ' thp-highlighted' : ''}`}
              >
                {plan.badge && <div className="thp-most-popular-badge">{plan.badge}</div>}
                <h3 className="thp-plan-name">{plan.name}</h3>
                <p className="thp-plan-desc">{plan.desc}</p>
                <div className="thp-divider" />
                <div className="thp-plan-price-wrapper">
                  <div className={`thp-plan-price${plan.customPriceTitle ? ' thp-talk' : ''}`}>
                    {displayPrice}
                  </div>
                  <div className="thp-plan-billing-info">{billingText}</div>
                </div>
                <div className="thp-divider" />
                <div className="thp-stats-grid">
                  {plan.stats.map((stat) => (
                    <div className="thp-stat-item" key={stat.label}>
                      <span className="thp-stat-label">{stat.label}</span>
                      <span className="thp-stat-value">{stat.value}</span>
                    </div>
                  ))}
                </div>
                <ul className="thp-feature-list">
                  {plan.features.map((feat) => (
                    <li className="thp-feature-item" key={feat}>
                      <div className="thp-feature-icon">
                        <PlanCheckIcon highlighted={plan.highlighted} />
                      </div>
                      {feat}
                    </li>
                  ))}
                </ul>
                {plan.external ? (
                  <a
                    href={plan.externalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={plan.ctaClass}
                  >
                    {plan.ctaText}
                  </a>
                ) : (
                  <a href="/contact-us" className={plan.ctaClass} onClick={handlePlanNav}>
                    {plan.ctaText}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

