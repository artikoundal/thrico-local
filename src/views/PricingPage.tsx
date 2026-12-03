'use client';

import React, { useEffect, useState } from 'react';
import {
  ADDON_BASE_ROWS,
  BOOK_DEMO_URL,
  COMPARISON_SECTIONS,
  EMAIL_PACKAGE_ROWS,
  PRICING_FAQS,
  PRICING_PLANS,
  REGION_OPTIONS,
} from '../data/pricingData';
import '../styles/pricing-page.css';

function PlanFeatureIcon({ highlighted }) {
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

function ComparisonCell({ value }) {
  if (value === '✓') {
    return <span className="thp-check">✓</span>;
  }
  if (value === '-') {
    return <span className="thp-cross-icon">-</span>;
  }
  if (value === 'SOON') {
    return <span className="thp-badge-soon">To be live soon</span>;
  }
  return value;
}

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [region, setRegion] = useState('INR');
  const [openFaqIndices, setOpenFaqIndices] = useState(() => new Set());

  useEffect(() => {
    const updateHeaderOffset = () => {
      const header = (
        document.querySelector('.thrico-navbar') ||
        document.querySelector('header') ||
        document.querySelector('.site-header')
      ) as HTMLElement | null;
      if (header) {
        const offset = header.offsetHeight || header.getBoundingClientRect().height || 80;
        document.documentElement.style.setProperty('--thrico-header-offset', `${offset}px`);
      }
    };

    updateHeaderOffset();
    window.addEventListener('resize', updateHeaderOffset);
    window.addEventListener('scroll', updateHeaderOffset, { passive: true });
    return () => {
      window.removeEventListener('resize', updateHeaderOffset);
      window.removeEventListener('scroll', updateHeaderOffset);
    };
  }, []);

  const toggleFaq = (index) => {
    setOpenFaqIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const billingInfoText = billingCycle === 'monthly' ? '/ month' : '/ month · billed yearly';
  const compareSuffix = billingCycle === 'monthly' ? '/mo' : '/mo (yearly)';

  const getPlanPrice = (planId) => {
    const plan = PRICING_PLANS.find((p) => p.id === planId);
    return plan?.prices?.[region]?.[billingCycle] ?? '';
  };

  return (
    <div className="pricing-page-root">
      {/* Hero Section */}
      <section id="hero" className="solution-hero top-space border-0 pb-3">
        <div className="solution-hero-content">
          <h1 className="hero-title">
            Build Thriving Communities with Thrico plan that suits your goals
          </h1>
          <p className="hero-subtitle">No credit card required. You may cancel at any time.</p>
        </div>
      </section>

      {/* Plans Section */}
      <div className="thp-pricing-container">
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
                className={`thp-toggle-btn thp-btn-monthly ${billingCycle === 'monthly' ? 'thp-active' : ''}`}
                onClick={() => setBillingCycle('monthly')}
              >
                Monthly
              </button>
              <button
                type="button"
                id="thp-btn-yearly"
                className={`thp-toggle-btn thp-btn-yearly ${billingCycle === 'yearly' ? 'thp-active' : ''}`}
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
            {REGION_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Pricing Cards Grid */}
        <div className="thp-pricing-grid">
          {PRICING_PLANS.map((plan) => {
            const displayPrice = plan.staticPrice ?? plan.prices[region][billingCycle];
            const displayBilling = plan.staticBillingInfo ?? billingInfoText;

            return (
              <div
                key={plan.id}
                className={`thp-pricing-card ${plan.highlighted ? 'thp-highlighted' : ''}`}
              >
                {plan.badge && <div className="thp-most-popular-badge">{plan.badge}</div>}
                <h3 className="thp-plan-name">{plan.name}</h3>
                <p className="thp-plan-desc">{plan.description}</p>
                <div className="thp-divider" />
                <div className="thp-plan-price-wrapper">
                  <div className={`thp-plan-price ${plan.staticPrice ? 'thp-talk' : ''}`}>
                    {displayPrice}
                  </div>
                  <div className="thp-plan-billing-info">{displayBilling}</div>
                </div>
                <div className="thp-divider" />
                <div className="thp-stats-grid">
                  {plan.stats.map((stat) => (
                    <div key={stat.label} className="thp-stat-item">
                      <span className="thp-stat-label">{stat.label}</span>
                      <span className="thp-stat-value">{stat.value}</span>
                    </div>
                  ))}
                </div>
                <ul className="thp-feature-list">
                  {plan.features.map((feat) => (
                    <li key={feat} className="thp-feature-item">
                      <div className="thp-feature-icon">
                        <PlanFeatureIcon highlighted={plan.highlighted} />
                      </div>
                      {feat}
                    </li>
                  ))}
                </ul>
                <a
                  href={BOOK_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={plan.ctaClassName}
                >
                  {plan.ctaLabel}
                </a>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add-Ons Section */}
      <div className="thp-compare-section thp-addons-section">
        <div className="thp-billing-indicator" style={{ marginBottom: '40px' }}>
          <div className="thp-status-dot" />
          Add Ons
        </div>
        <div className="thp-addons-table-wrapper">
          <table className="thp-addons-table">
            <thead>
              <tr>
                <th style={{ width: '50%' }}>Add Ons</th>
                <th
                  style={{ width: '50%' }}
                  className={`thp-addon-col-usd ${region === 'USD' ? 'thp-curr-active' : ''}`}
                >
                  USD ($)
                </th>
                <th
                  style={{ width: '50%' }}
                  className={`thp-addon-col-inr ${region === 'INR' ? 'thp-curr-active' : ''}`}
                >
                  INR (Rs.)
                </th>
                <th
                  style={{ width: '50%' }}
                  className={`thp-addon-col-aed ${region === 'AED' ? 'thp-curr-active' : ''}`}
                >
                  AED
                </th>
              </tr>
            </thead>
            <tbody>
              {ADDON_BASE_ROWS.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td className={`thp-addon-col-usd ${region === 'USD' ? 'thp-curr-active' : ''}`}>
                    {row.USD}
                  </td>
                  <td className={`thp-addon-col-inr ${region === 'INR' ? 'thp-curr-active' : ''}`}>
                    {row.INR}
                  </td>
                  <td className={`thp-addon-col-aed ${region === 'AED' ? 'thp-curr-active' : ''}`}>
                    {row.AED}
                  </td>
                </tr>
              ))}
              <tr className="thp-addon-sub-header">
                <td colSpan={2}>
                  <strong>Branded Email (Custom Domain)</strong>
                </td>
              </tr>
              {EMAIL_PACKAGE_ROWS.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td className={`thp-addon-col-usd ${region === 'USD' ? 'thp-curr-active' : ''}`}>
                    {row.USD}
                  </td>
                  <td className={`thp-addon-col-inr ${region === 'INR' ? 'thp-curr-active' : ''}`}>
                    {row.INR}
                  </td>
                  <td className={`thp-addon-col-aed ${region === 'AED' ? 'thp-curr-active' : ''}`}>
                    {row.AED}
                  </td>
                </tr>
              ))}
              <tr className="thp-highlight-row">
                <td>
                  <strong>AI Content Moderation</strong>
                </td>
                <td>
                  <span className="thp-badge-soon">To be live soon</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Modules & Features Comparison Table */}
      <div className="thp-compare-section">
        <div className="thp-billing-indicator" style={{ marginBottom: '20px' }}>
          <div className="thp-status-dot" />
          Modules &amp; Features
        </div>
        <div className="thp-compare-table-wrapper">
          <table className="thp-compare-table">
            <thead>
              <tr>
                <th style={{ width: '28%' }} />
                <th style={{ width: '18%' }}>
                  <div className="thp-compare-header-title">Starter</div>
                  <div className="thp-compare-header-subtitle thp-sub-starter">
                    {getPlanPrice('starter')} {compareSuffix}
                  </div>
                  <a
                    className="thrico-outline-btns"
                    href={BOOK_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Started
                  </a>
                </th>
                <th style={{ width: '18%' }}>
                  <div className="thp-compare-header-title">Growth</div>
                  <div className="thp-compare-header-subtitle thp-sub-growth">
                    {getPlanPrice('growth')} {compareSuffix}
                  </div>
                  <a
                    className="thrico-btns"
                    href={BOOK_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Started
                  </a>
                </th>
                <th style={{ width: '18%' }}>
                  <div className="thp-compare-header-title">Thrive</div>
                  <div className="thp-compare-header-subtitle thp-sub-thrive">
                    {getPlanPrice('thrive')} {compareSuffix}
                  </div>
                  <a
                    className="thrico-outline-btns"
                    href={BOOK_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Started
                  </a>
                </th>
                <th style={{ width: '18%' }}>
                  <div className="thp-compare-header-title">Custom</div>
                  <div className="thp-compare-header-subtitle">Talk to sales</div>
                  <a
                    className="thrico-outline-btns"
                    href={BOOK_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Started
                  </a>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_SECTIONS.map((section) => (
                <React.Fragment key={section.number}>
                  <tr className="thp-compare-section-row">
                    <td colSpan={5}>
                      <span className="thp-compare-section-number">{section.number}</span>{' '}
                      {section.title}
                    </td>
                  </tr>
                  {section.rows.map((row) => (
                    <tr key={`${section.number}-${row.label}`}>
                      <td style={row.indent ? { paddingLeft: '28px' } : undefined}>{row.label}</td>
                      {row.values.map((val, colIdx) => (
                        <td key={colIdx}>
                          <ComparisonCell value={val} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="solution-faq-section top-space bottom-space">
        <div className="enterprise-heading-box">
          <h2 className="enterprise-title-main">Frequently Asked Questions</h2>
        </div>
        <div className="innerpage-faq-list">
          {PRICING_FAQS.map((faq, index) => {
            const isOpen = openFaqIndices.has(index);
            return (
              <div
                key={faq.question}
                className={`innerpage-faq-item ${isOpen ? 'active' : ''}`}
              >
                <button
                  type="button"
                  className="innerpage-faq-question"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(index)}
                >
                  <h3>{faq.question}</h3>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="lucide lucide-chevron-down innerpage-faq-icon"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                <div className="innerpage-faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

