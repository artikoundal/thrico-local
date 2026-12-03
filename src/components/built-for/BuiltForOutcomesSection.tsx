'use client';

import { useState } from 'react';
import BuiltForIcon from './BuiltForIcons';
import EnterpriseTabSwitcher from './EnterpriseTabSwitcher';

/**
 * 10x6 Outcomes Matrix Grid featuring 44 outcome tiles + 4 centered Engine cards + CTA button.
 */
export default function BuiltForOutcomesSection({
  outcomes,
  onBookDemoClick,
  hasTopSpace = true,
}) {
  const [activeTab, setActiveTab] = useState('internal');
  const items = outcomes.hasTabs ? outcomes.tabs?.[activeTab] || [] : outcomes.items || [];

  const handleCta = (e) => {
    if (onBookDemoClick) {
      e.preventDefault();
      onBookDemoClick();
    }
  };

  return (
    <div className={`thrico-outcomes-section${hasTopSpace ? ' top-space' : ''} bottom-space`}>
      <div className="enterprise-heading-box">
        <h2 className="enterprise-title-main">{outcomes.title}</h2>
        {outcomes.hasTabs ? (
          <EnterpriseTabSwitcher
            activeTab={activeTab}
            onChange={setActiveTab}
            prefix="outcomes"
          />
        ) : null}
        <p className="enterprise-description-text">{outcomes.subtitle}</p>
      </div>

      <div className="thrico-outcomes-wrapper">
        <div className="thrico-outcomes-matrix-grid">
          {items.map((item, idx) =>
            item.kind === 'engine' ? (
              <div
                key={`engine-${idx}`}
                className={`thrico-engine-card ${item.engineClass || ''}`}
              >
                <div className="thrico-engine-graphic-area">
                  <img
                    src={item.img}
                    alt={item.alt || item.title}
                    className="thrico-engine-graphic-img"
                  />
                </div>
                <h3 className="thrico-engine-title">{item.title}</h3>
              </div>
            ) : (
              <div
                key={`tile-${idx}`}
                className={`thrico-outcomes-tile${item.faded ? ' is-faded' : ''}`}
              >
                <div className={`tile-icon ${item.colorClass || ''}`}>
                  {item.lucide ? <BuiltForIcon name={item.lucide} /> : null}
                </div>
                <span className="tile-label">{item.label}</span>
              </div>
            )
          )}
        </div>

        <div className="thrico-outcomes-btn-wrap">
          <a
            href={outcomes.ctaHref || '#built-for-demo'}
            className="thrico-btns"
            onClick={handleCta}
          >
            {outcomes.ctaText || 'Book A Demo'}
          </a>
        </div>
      </div>
    </div>
  );
}
