'use client';

import React, { useEffect, useState } from 'react';
import { DEFAULT_ECOSYSTEMS, type DefaultEcosystemItem } from '@/data/defaultEcosystems';

interface EcosystemItem extends DefaultEcosystemItem {
  _id?: string;
}

export default function DiverseEcosystems({ setCurrentPage }) {
  const [ecosystems, setEcosystems] = useState<EcosystemItem[]>(DEFAULT_ECOSYSTEMS);
  const [activeTabKey, setActiveTabKey] = useState<string>(DEFAULT_ECOSYSTEMS[0].tabId);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/ecosystems', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!cancelled && json?.success && Array.isArray(json.data) && json.data.length > 0) {
          setEcosystems(json.data);
          setActiveTabKey((prev) => {
            const exists = json.data.some(
              (item: EcosystemItem) => (item._id || item.tabId) === prev || item.tabId === prev
            );
            return exists ? prev : json.data[0]._id || json.data[0].tabId;
          });
        }
      })
      .catch(() => {
        // Keep default fallback ecosystems if API is unavailable
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const currentTab =
    ecosystems.find((e) => (e._id || e.tabId) === activeTabKey || e.tabId === activeTabKey) ||
    ecosystems[0];

  if (!currentTab) return null;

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
          {ecosystems.map((tab) => {
            const key = tab._id || tab.tabId;
            const isActive = (currentTab._id || currentTab.tabId) === key;
            return (
              <button
                key={key}
                type="button"
                className={`ai-solutions-tab ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTabKey(key)}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        <div
          className={`ai-solutions-card ai-solutions-tab-pane active ${currentTab.bgClass || 'startups-bg'}`}
          id={currentTab.tabId}
        >
          <div className="ai-solutions-card-left">
            <h2 className="ai-solutions-heading">{currentTab.heading}</h2>
            <p className="ai-solutions-desc">{currentTab.desc}</p>

            {currentTab.bestFor && currentTab.bestFor.length > 0 && (
              <div className="best-for-section">
                <div className="best-for-label">Best For</div>
                <ul className="best-for-list">
                  {currentTab.bestFor.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <a
              className="thrico-btns align-self-start"
              href={`/${(currentTab.targetPage || '').replace(/^\/+/, '')}`}
              onClick={(e) => {
                if (setCurrentPage && currentTab.targetPage) {
                  e.preventDefault();
                  setCurrentPage(currentTab.targetPage.replace(/^\/+/, ''));
                }
              }}
            >
              Explore More
            </a>
          </div>

          <div className="ai-solutions-card-right">
            <div className="ai-solutions-agent-list">
              {(currentTab.agentItems || []).map((agent, aIdx) => (
                <div key={aIdx} className="ai-solutions-agent-item">
                  {agent.icon && <img src={agent.icon} alt="Icon" />}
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
