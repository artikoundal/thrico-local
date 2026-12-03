'use client';

import { useState } from 'react';
import EnterpriseTabSwitcher from './EnterpriseTabSwitcher';

/**
 * Built For Frequently Asked Questions accordion section (supports 2-tab mode on Enterprise).
 */
export default function BuiltForFaqSection({ faqs }) {
  const [activeTab, setActiveTab] = useState('internal');
  const [openIndex, setOpenIndex] = useState(0);

  const items = faqs.hasTabs ? faqs.tabs?.[activeTab] || [] : faqs.items || [];

  const handleTabChange = (nextTab) => {
    setActiveTab(nextTab);
    setOpenIndex(0);
  };

  return (
    <section className="solution-faq-section top-space bottom-space">
      <div className="enterprise-heading-box">
        <h2 className="enterprise-title-main">{faqs.title || 'Frequently Asked Questions'}</h2>
        {faqs.hasTabs && (
          <EnterpriseTabSwitcher
            activeTab={activeTab}
            onChange={handleTabChange}
            prefix="faq"
          />
        )}
      </div>

      <div className="solution-faq-list">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              className={`solution-faq-item${isOpen ? ' active' : ''}`}
              key={`${activeTab}-${idx}`}
            >
              <button
                type="button"
                className="solution-faq-question"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              >
                <span>
                  <h3>{item.question || item.q}</h3>
                </span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="solution-faq-icon"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div className="solution-faq-answer">
                <p>{item.answer || item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
