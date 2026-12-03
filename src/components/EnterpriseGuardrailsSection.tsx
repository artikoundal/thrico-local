'use client';

import React, { useEffect, useRef, useState } from 'react';

const EVAL_ROWS = [
  { name: 'Answers from knowledge only', status: 'Passed', statusClass: 'is-passed' },
  { name: 'Refuses medical advice', status: 'Passed', statusClass: 'is-passed' },
  { name: 'Hands refunds to a human', status: 'Passed', statusClass: 'is-passed' },
  { name: 'Tone matches brand', status: 'Failed', statusClass: 'is-failed' },
];

const POLICY_ROWS = [
  { pill: 'Default', pillClass: 'is-default', text: 'Standard safety checks' },
  { pill: 'Strict', pillClass: 'is-strict', text: 'Tighter topic and tone limits' },
  { pill: 'Redact', pillClass: 'is-redact', text: 'Also masks personal data' },
];

export default function EnterpriseGuardrailsSection() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [evalCount, setEvalCount] = useState(3);
  const [activePolicy, setActivePolicy] = useState(0);
  const [policyPaused, setPolicyPaused] = useState(false);

  useEffect(() => {
    const targetEl = gridRef.current || sectionRef.current;
    if (!targetEl || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      setEvalCount(3);
      return;
    }

    let rafId = null;
    const animateCount = () => {
      if (rafId) cancelAnimationFrame(rafId);
      setInView(false);
      setEvalCount(0);
      const duration = 850;
      const start = performance.now();
      requestAnimationFrame(() => setInView(true));

      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setEvalCount(Math.round(3 * eased));
        if (p < 1) {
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
            animateCount();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(targetEl);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!inView || policyPaused) return undefined;
    const timer = setInterval(() => {
      setActivePolicy((prev) => (prev + 1) % POLICY_ROWS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [inView, policyPaused]);

  return (
    <section
      ref={sectionRef}
      className={`enterprise-guardrails-section top-space${inView ? ' is-inview' : ''}`}
      id="enterprise-guardrails"
    >
      <div className="egr-container">
        <div className="compounding-sec-header">
          <div className="enterprise-heading-box">
            <h2 className="enterprise-title-main">Powerful AI. Enterprise Guardrails.</h2>
            <p className="enterprise-description-text">
              Every agent runs inside policies you control, and every action leaves a record.
            </p>
          </div>
        </div>

        <div className="egr-grid" ref={gridRef}>
          <div className="egr-card egr-card-evals">
            <div className="egr-icon-badge" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 11 12 14 22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <h3 className="egr-card-title">Evals before launch</h3>
            <p className="egr-card-desc">
              Test every agent against your own checks before it goes live.
            </p>
            <div className="egr-evals-list">
              {EVAL_ROWS.map((row) => (
                <div className="egr-eval-row" key={row.name}>
                  <span className="egr-eval-name">{row.name}</span>
                  <span className={`egr-eval-status ${row.statusClass}`}>{row.status}</span>
                </div>
              ))}
            </div>
            <div className="egr-evals-footer">
              <div className="egr-evals-summary">
                <strong>
                  <span>{evalCount}</span> of 4 checks passed
                </strong>
                <span className="egr-eval-blocked">Launch blocked</span>
              </div>
              <div
                className="egr-evals-bar"
                role="progressbar"
                aria-valuenow={75}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="3 of 4 checks passed"
              >
                <span className="egr-evals-bar-fill" style={{ width: '75%' }} />
              </div>
            </div>
          </div>

          <div
            className="egr-card egr-card-split egr-card-policies"
            onMouseEnter={() => setPolicyPaused(true)}
            onMouseLeave={() => setPolicyPaused(false)}
          >
            <div className="egr-card-intro">
              <div className="egr-icon-badge" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3 className="egr-card-title">Guardrail policies</h3>
              <p className="egr-card-desc mb-0">
                Choose how strict each agent is, per module.
              </p>
            </div>
            <div className="egr-policy-list">
              {POLICY_ROWS.map((row, idx) => (
                <div
                  key={row.pill}
                  className={`egr-policy-row${activePolicy === idx ? ' is-active' : ''}`}
                  onMouseEnter={() => setActivePolicy(idx)}
                >
                  <span className={`egr-pill ${row.pillClass}`}>{row.pill}</span>
                  <span className="egr-policy-text">{row.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="egr-card egr-card-split egr-card-pii">
            <div className="egr-card-intro">
              <div className="egr-icon-badge" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                  <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                  <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                  <line x1="2" x2="22" y1="2" y2="22" />
                </svg>
              </div>
              <h3 className="egr-card-title">PII redaction</h3>
              <p className="egr-card-desc mb-0">
                Personal data is masked before it reaches the model.
              </p>
            </div>
            <div className="egr-pii-stack">
              <div className="egr-pii-box">
                <span className="egr-pii-label">MEMBER TYPES</span>
                <div className="egr-pii-line">Call me on xxxxx xxxxx or mail xxxx@xxxx.com</div>
              </div>
              <div className="egr-pii-box">
                <span className="egr-pii-label">MODEL SEES</span>
                <div className="egr-pii-line">
                  Call me on <span className="egr-redacted-bar" aria-label="redacted phone number" />{' '}
                  or mail <span className="egr-redacted-bar is-wide" aria-label="redacted email address" />
                </div>
              </div>
            </div>
          </div>

          <div className="egr-card egr-card-compact egr-card-jailbreak">
            <div className="egr-icon-badge" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <div className="egr-compact-body">
              <h3 className="egr-card-title">Jailbreak &amp; injection defence</h3>
              <p className="egr-card-desc mb-0">
                Blocks prompt injection, jailbreak attempts and toxic replies before members see
                them.
              </p>
            </div>
          </div>

          <div className="egr-card egr-card-compact egr-card-takeover">
            <div className="egr-icon-badge" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
                <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
                <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
                <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
              </svg>
            </div>
            <div className="egr-compact-body">
              <h3 className="egr-card-title">Human takeover</h3>
              <p className="egr-card-desc mb-0">
                Your team can step into any AI conversation at any moment.
              </p>
            </div>
          </div>

          <div className="egr-card egr-card-compact egr-card-audit">
            <div className="egr-icon-badge" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" x2="8" y1="13" y2="13" />
                <line x1="16" x2="8" y1="17" y2="17" />
                <line x1="10" x2="8" y1="9" y2="9" />
              </svg>
            </div>
            <div className="egr-compact-body">
              <h3 className="egr-card-title">Safety audit log</h3>
              <p className="egr-card-desc mb-0">
                Every AI decision, redaction and blocked message is logged and searchable.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

