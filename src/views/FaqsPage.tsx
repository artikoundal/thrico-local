'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import ResourceHero from '../components/ResourceHero';
import { FAQ_CATEGORIES } from '../data/faqsData';
import '../styles/resources-shared.css';

export default function FaqsPage() {
  const [activeTabId, setActiveTabId] = useState(FAQ_CATEGORIES[0]?.id || 'd2c-faq');
  // Track open item indexes per category; first item starts active matching live page
  const [openByTab, setOpenByTab] = useState({ [FAQ_CATEGORIES[0]?.id || 'd2c-faq']: new Set([0]) });

  const activeCategory = FAQ_CATEGORIES.find((cat) => cat.id === activeTabId) || FAQ_CATEGORIES[0];

  const handleTabSelect = (tabId, e) => {
    setActiveTabId(tabId);
    setOpenByTab((prev) => {
      if (prev[tabId]) return prev;
      return { ...prev, [tabId]: new Set([0]) };
    });
    if (e?.currentTarget) {
      e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  const toggleQuestion = (index) => {
    setOpenByTab((prev) => {
      const currentSet = new Set(prev[activeTabId] || []);
      if (currentSet.has(index)) {
        currentSet.delete(index);
      } else {
        currentSet.add(index);
      }
      return { ...prev, [activeTabId]: currentSet };
    });
  };

  const openIndices = openByTab[activeTabId] || new Set();

  return (
    <div className="resources-page-root">
      <ResourceHero title={'Frequently Asked\nQuestions'} bottomSpace={false} />

      <section className="solution-faq-section bottom-space">
        {/* Category Pill Tabs */}
        <div className="solution-faq-tabs" role="tablist" aria-label="FAQ categories">
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeTabId === cat.id}
              className={`solution-faq-tab ${activeTabId === cat.id ? 'active' : ''}`}
              onClick={(e) => handleTabSelect(cat.id, e)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Active Category Accordion List */}
        {activeCategory && (
          <div className="solution-faq-list" id={activeCategory.id}>
            {activeCategory.items.map((item, idx) => {
              const isOpen = openIndices.has(idx);
              return (
                <div
                  key={`${activeCategory.id}-${idx}`}
                  className={`solution-faq-item ${isOpen ? 'active' : ''}`}
                >
                  <button
                    type="button"
                    className="solution-faq-question"
                    aria-expanded={isOpen}
                    onClick={() => toggleQuestion(idx)}
                  >
                    <h3>{item.question}</h3>
                    <ChevronDown size={24} className="solution-faq-icon" aria-hidden="true" />
                  </button>
                  <div className="solution-faq-answer">
                    <p>{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

