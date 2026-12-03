'use client';

import React, { useEffect, useRef, useState } from 'react';

const RFM_ROWS = [
  { label: 'Recency', score: 5, filledCount: 5 },
  { label: 'Frequency', score: 4, filledCount: 4 },
  { label: 'Monetary', score: 4, filledCount: 4 },
];

const AI_SUMMARY_CARDS = [
  {
    titleClass: 'is-strength',
    title: 'KEY STRENGTHS',
    bullets: ['Top 5% event attendance', 'Answers new members in forums'],
  },
  {
    titleClass: 'is-risk',
    title: 'RISK FACTORS',
    bullets: ['No purchase in 41 days', 'Skipped last 2 surveys'],
  },
  {
    titleClass: 'is-action',
    title: 'RECOMMENDED ACTIONS',
    bullets: ['Invite to Ambassador program', 'Send early-access offer'],
  },
];

const RFM_SEGMENTS = ['Champion', 'Loyal', 'Potential Loyalist', 'New', 'Hibernating', 'Lost'];

export default function Customer360Section({ setCurrentPage }) {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      setProgress(1);
      return;
    }

    let rafId = null;
    const animateEntrance = () => {
      if (rafId) cancelAnimationFrame(rafId);
      setInView(false);
      setProgress(0);
      const duration = 1150;
      const startTime = performance.now();
      requestAnimationFrame(() => setInView(true));

      const tick = (now) => {
        const raw = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - raw, 3);
        setProgress(eased);
        if (raw < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    let hasAnimated = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            animateEntrance();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const healthVal = Math.round(86 * progress);
  const postsVal = Math.round(42 * progress);
  const eventsVal = Math.round(14 * progress);
  const storeVal = Math.round(7 * progress);
  const pointsVal = Math.round(3240 * progress).toLocaleString('en-US');

  return (
    <section
      ref={sectionRef}
      className={`customer-360-section bottom-space${inView ? ' is-inview' : ''}`}
      id="customer-360"
    >
      <div className="c360-container">
        <div className="compounding-sec-header">
          <div className="enterprise-heading-box">
            <h2 className="enterprise-title-main">Engage &amp; Personalize at Scale</h2>
            <p className="enterprise-description-text">
              One profile that brings together community activity, website behaviour, purchases and{' '}
              <br className="d-none d-md-inline" />
              points, with AI telling you what to do next.
            </p>
          </div>
        </div>

        <div className="c360-grid">
          <div className="c360-profile-card">
            <div className="c360-member-top">
              <div className="c360-member-identity">
                <div className="c360-avatar">
                  <img
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060549/outer-Circle08.png"
                    alt="Ananya Rao"
                    loading="lazy"
                  />
                </div>
                <div className="c360-member-meta">
                  <h3 className="c360-member-name">Ananya Rao</h3>
                  <p className="c360-member-sub">Member since Mar 2024 &middot; Last active 2h ago</p>
                </div>
              </div>
              <span className="c360-badge-champion">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                Champion
              </span>
            </div>

            <div className="c360-health-rfm">
              <div className="c360-health-col">
                <div className="c360-eyebrow text-center">HEALTH SCORE</div>
                <div className="c360-gauge-wrap">
                  <svg className="c360-gauge-svg" viewBox="0 0 126 70" fill="none" aria-hidden="true">
                    <path
                      d="M 13 60 A 50 50 0 0 1 113 60"
                      stroke="#E5E7EB"
                      strokeWidth="9.5"
                      strokeLinecap="round"
                    />
                    <path
                      className="c360-gauge-arc"
                      d="M 13 60 A 50 50 0 0 1 113 60"
                      stroke="#0EA568"
                      strokeWidth="9.5"
                      strokeLinecap="round"
                      strokeDasharray="135.1 157.1"
                    />
                  </svg>
                  <div className="c360-gauge-value">{healthVal}</div>
                </div>
                <div className="c360-gauge-status">Excellent</div>
              </div>

              <div className="c360-rfm-col">
                <div className="c360-eyebrow">RFM SEGMENT</div>
                <div className="c360-rfm-rows">
                  {RFM_ROWS.map((row) => (
                    <div className="c360-rfm-row" key={row.label}>
                      <span className="c360-rfm-label">{row.label}</span>
                      <div className="c360-rfm-bars" aria-label={`${row.label} ${row.score} out of 5`}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className={i < row.filledCount ? 'is-filled' : undefined} />
                        ))}
                      </div>
                      <span className="c360-rfm-score">{Math.round(row.score * progress)}</span>
                    </div>
                  ))}
                </div>
                <p className="c360-rfm-caption">
                  Visited 2 days ago &middot; 14 sessions this month &middot; &#8377;18,400 lifetime spend
                </p>
              </div>
            </div>

            <div className="c360-metrics-row">
              <div className="c360-metric-cell">
                <span className="c360-metric-label">COMMUNITY</span>
                <strong className="c360-metric-val">{postsVal}</strong>
                <span className="c360-metric-sub">posts &amp; replies</span>
              </div>
              <div className="c360-metric-cell">
                <span className="c360-metric-label">EVENTS</span>
                <strong className="c360-metric-val">{eventsVal} / 20</strong>
                <span className="c360-metric-sub">attended / registered</span>
              </div>
              <div className="c360-metric-cell">
                <span className="c360-metric-label">STORE</span>
                <strong className="c360-metric-val">{storeVal}</strong>
                <span className="c360-metric-sub">Shopify orders</span>
              </div>
              <div className="c360-metric-cell">
                <span className="c360-metric-label">POINTS</span>
                <strong className="c360-metric-val">{pointsVal}</strong>
                <span className="c360-metric-sub">gamification</span>
              </div>
            </div>

            <div className="c360-ai-box">
              <div className="c360-ai-header">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
                </svg>
                <span>AI member summary</span>
              </div>
              <div className="c360-ai-cards">
                {AI_SUMMARY_CARDS.map((card) => (
                  <div className="c360-ai-mini-card" key={card.title}>
                    <h4 className={`c360-ai-mini-title ${card.titleClass}`}>{card.title}</h4>
                    <ul className="c360-ai-list">
                      {card.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="c360-right-stack">
            <div className="c360-feature-card">
              <div className="c360-icon-circle is-indigo" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="c360-feature-body">
                <h3 className="c360-feature-title">Unified profile</h3>
                <p className="c360-feature-desc">
                  Community app activity, website visits and devices, Shopify orders, event attendance
                  and points in one member record.
                </p>
              </div>
            </div>

            <div className="c360-feature-card">
              <div className="c360-icon-circle is-emerald" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m12 14 4-4" />
                  <path d="M3.34 19a10 10 0 1 1 17.32 0" />
                </svg>
              </div>
              <div className="c360-feature-body">
                <h3 className="c360-feature-title">Health score &amp; RFM</h3>
                <p className="c360-feature-desc">
                  Every member is scored from Excellent to At Risk and segmented by recency, frequency
                  and spend.
                </p>
                <div className="c360-segment-pills">
                  {RFM_SEGMENTS.map((seg) => (
                    <span key={seg}>{seg}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="c360-feature-card">
              <div className="c360-icon-circle is-purple" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
                </svg>
              </div>
              <div className="c360-feature-body">
                <h3 className="c360-feature-title">AI member summary</h3>
                <p className="c360-feature-desc">
                  One click shows what each member loves, where they are slipping, and the next best
                  action.
                </p>
              </div>
            </div>

            <div className="c360-feature-card">
              <div className="c360-icon-circle is-orange" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <div className="c360-feature-body">
                <h3 className="c360-feature-title">Customer 360 API</h3>
                <p className="c360-feature-desc">
                  Pull any profile into your CRM or app with a scoped API key.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="c360-cta-row">
          <a
            className="thrico-btns"
            href="/contact-us"
            onClick={(e) => {
              if (setCurrentPage) {
                e.preventDefault();
                setCurrentPage('contact-us');
              }
            }}
          >
            See Customer 360 in action
          </a>
          <a
            className="white-btn"
            href="https://accounts.thrico.com/sign-up"
            target="_blank"
            rel="noopener noreferrer"
          >
            Start Free Trial
          </a>
        </div>
      </div>
    </section>
  );
}

