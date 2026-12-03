'use client';

import React, { useState } from 'react';

const HOME_FAQS = [
  {
    q: 'How long does it take to launch a branded app?',
    a: 'Most communities launch their web portal in days. Branded iOS and Android apps follow after App Store and Play Store review, and we handle the submission for you.',
  },
  {
    q: 'Who owns the member data?',
    a: 'You do. Your audience, your data and your community stay yours, and you can export it or pull it into your CRM through the Customer 360 API.',
  },
  {
    q: 'What is Customer 360?',
    a: 'A single profile for every member that combines community activity, website behaviour, store orders and points, with a health score, RFM segment and an AI summary of next best actions.',
  },
  {
    q: 'How do the AI agents stay safe?',
    a: 'Each agent runs under a guardrail policy (Default, Strict or Redact), with PII redaction, jailbreak protection, pre-launch evals, human takeover and a full safety audit log.',
  },
  {
    q: 'Can we migrate from another community platform?',
    a: 'Yes. Our team helps import members, content and points history from your current tools.',
  },
  {
    q: 'Can Thrico run on our own infrastructure?',
    a: 'Yes. Choose cloud, on-premises, private cloud, hybrid or a fully managed service.',
  },
];

export default function HomeFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="home-faq-section bottom-space" id="home-faq">
      <div className="solution-faq-section">
        <div className="enterprise-heading-box">
          <h2 className="enterprise-title-main">Frequently Asked Questions</h2>
        </div>

        <div className="solution-faq-list">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`solution-faq-item${isOpen ? ' active' : ''}`}
              >
                <button
                  type="button"
                  className="solution-faq-question"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <h3>{item.q}</h3>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="solution-faq-icon"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                <div className="solution-faq-answer">
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

