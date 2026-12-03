'use client';

import React, { useState } from 'react';
import {
  CalendarDays,
  ChartLine,
  CircleDollarSign,
  FileText,
  LayoutGrid,
  MessageSquare,
  ShieldCheck,
  ShoppingBag,
  Sparkle,
  Users,
} from 'lucide-react';

const CURRENCIES = {
  INR: { label: 'India (₹)', symbol: '₹', spaced: false, locale: 'en-IN', factorFromInr: 1, step: 500 },
  USD: { label: 'USA ($)', symbol: '$', spaced: false, locale: 'en-US', factorFromInr: 0.012, step: 10 },
  AED: { label: 'UAE (AED)', symbol: 'AED', spaced: true, locale: 'en-US', factorFromInr: 0.045, step: 25 },
};

const STACK_TOOLS = [
  {
    id: 'community-platform',
    title: 'Community platform',
    sub: 'Forum or group app',
    colorClass: 'is-indigo',
    Icon: Users,
    pills: ['Feed', 'Forums', 'Groups', 'Events'],
    baseInr: 15000,
    gain: 'Activity flows straight into points and the member profile',
  },
  {
    id: 'loyalty-gamification',
    title: 'Loyalty & gamification',
    sub: 'Points / loyalty app',
    colorClass: 'is-amber',
    Icon: CircleDollarSign,
    pills: ['Points', 'Badges', 'Streaks', 'Games'],
    baseInr: 12000,
    gain: 'Rewards any action in any module, not just purchases',
  },
  {
    id: 'branded-app',
    title: 'Branded app & website',
    sub: 'Agency build + CMS',
    colorClass: 'is-purple',
    Icon: LayoutGrid,
    pills: ['iOS & Android app', 'Website builder'],
    baseInr: 40000,
    gain: 'One login and one brand across app and web',
  },
  {
    id: 'marketing-automation',
    title: 'Marketing automation',
    sub: 'Email + push + WhatsApp tools',
    colorClass: 'is-emerald',
    Icon: MessageSquare,
    pills: ['Email', 'Push', 'WhatsApp', 'UTM'],
    baseInr: 18000,
    gain: 'Targets by engagement and wallet, not just contact lists',
  },
  {
    id: 'cdp',
    title: 'Customer data platform',
    sub: 'CDP or analytics suite',
    colorClass: 'is-sky',
    Icon: ChartLine,
    pills: ['Customer 360', 'Health score', 'RFM'],
    baseInr: 25000,
    gain: 'Community, web, store and points data in one profile',
  },
  {
    id: 'ai-agents',
    title: 'AI chatbot & agents',
    sub: 'Chatbot builder',
    colorClass: 'is-slate',
    Icon: Sparkle,
    pills: ['AI Chat', 'Chatbots', 'Agents', 'Voice'],
    baseInr: 20000,
    gain: 'Agents already know your members, content and events',
  },
  {
    id: 'surveys',
    title: 'Surveys & feedback',
    sub: 'Form / survey tool',
    colorClass: 'is-pink',
    Icon: FileText,
    pills: ['Surveys', 'Polls', 'Sentiment'],
    baseInr: 5000,
    gain: 'Responses enrich the profile and the AI summary',
  },
  {
    id: 'commerce',
    title: 'Commerce & offers',
    sub: 'Store + coupon tools',
    colorClass: 'is-orange',
    Icon: ShoppingBag,
    pills: ['Shop', 'Offers', 'Listings', 'Sponsors'],
    baseInr: 10000,
    gain: 'Pay with points or cash; purchases feed Customer 360',
  },
  {
    id: 'jobs-mentorship',
    title: 'Jobs & mentorship',
    sub: 'Job board + booking tool',
    colorClass: 'is-violet',
    Icon: CalendarDays,
    pills: ['Jobs', 'Mentorship'],
    baseInr: 8000,
    gain: 'Members apply and mentor with their community reputation',
  },
  {
    id: 'moderation',
    title: 'Moderation & safety',
    sub: 'Moderation service',
    colorClass: 'is-rose',
    Icon: ShieldCheck,
    pills: ['Care Console', 'AI moderation', 'Guardrails'],
    baseInr: 7000,
    gain: 'One policy across feed, chat and AI replies',
  },
];

function formatMoney(num, code) {
  const cfg = CURRENCIES[code] || CURRENCIES.INR;
  const n = Math.max(0, Math.round(Number(num) || 0));
  return `${cfg.symbol}${cfg.spaced ? ' ' : ''}${n.toLocaleString(cfg.locale)}`;
}

function roundToStep(value, step) {
  return Math.max(0, Math.round(value / step) * step);
}

export default function StackConsolidationSection({ setCurrentPage }) {
  const [mode, setMode] = useState('without');
  const [currency, setCurrency] = useState('INR');
  const [selectedTools, setSelectedTools] = useState(() =>
    Object.fromEntries(STACK_TOOLS.map((t) => [t.id, true]))
  );
  const [baseInrSpend, setBaseInrSpend] = useState(() =>
    Object.fromEntries(STACK_TOOLS.map((t) => [t.id, t.baseInr]))
  );

  const cfg = CURRENCIES[currency] || CURRENCIES.INR;

  const activeCount = STACK_TOOLS.reduce((sum, t) => sum + (selectedTools[t.id] ? 1 : 0), 0);
  const integrationsCount = activeCount > 1 ? (activeCount * (activeCount - 1)) / 2 : 0;

  const getDisplayVal = (id) => {
    const base = Number(baseInrSpend[id]) || 0;
    return roundToStep(base * cfg.factorFromInr, cfg.step);
  };

  const totalMonthly = STACK_TOOLS.reduce(
    (sum, t) => sum + (selectedTools[t.id] ? getDisplayVal(t.id) : 0),
    0
  );

  const handleToggleTool = (id) => {
    setSelectedTools((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSpendChange = (id, rawVal) => {
    const parsed = Math.max(0, parseFloat(rawVal) || 0);
    setSelectedTools((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
    setBaseInrSpend((prev) => ({ ...prev, [id]: parsed / cfg.factorFromInr }));
  };

  const handleStep = (id, dir) => {
    const cur = getDisplayVal(id);
    const nextVal = Math.max(0, cur + dir * cfg.step);
    setSelectedTools((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
    setBaseInrSpend((prev) => ({ ...prev, [id]: nextVal / cfg.factorFromInr }));
  };

  const kpis =
    mode === 'with'
      ? [
          { num: '1', label: 'tools to buy' },
          { num: '1', label: 'logins for members' },
          { num: '0', label: 'data silos' },
          { num: '0', label: 'tool-to-tool links to maintain' },
        ]
      : [
          { num: '10', label: 'tools to buy' },
          { num: '10', label: 'logins for members' },
          { num: '10', label: 'data silos' },
          { num: '45', label: 'tool-to-tool links to maintain' },
        ];

  return (
    <section className="consolidation-section bottom-space" id="stack-consolidation">
      <div className="wsp-container">
        <div className="compounding-sec-header">
          <div className="enterprise-heading-box">
            <h2 className="enterprise-title-main">
              What a community stops
              <br />
              paying for separately
            </h2>
            <p className="enterprise-description-text">
              Most organisations stitch together ten tools, ten logins and ten copies of the same{' '}
              <br className="d-none d-md-inline" />
              member. Thrico replaces the stack with one platform and one member profile.
            </p>
          </div>
        </div>

        {/* 1. Without Thrico / With Thrico Visual Stack Box */}
        <div className="wsp-stack-showcase" id="wspShowcase" data-mode={mode}>
          <div className="wsp-toggle-wrap">
            <div className="wsp-toggle-bar" role="tablist" aria-label="Compare stack">
              <button
                type="button"
                className={`wsp-toggle-btn${mode === 'without' ? ' is-active' : ''}`}
                role="tab"
                aria-selected={mode === 'without'}
                onClick={() => setMode('without')}
              >
                Without Thrico
              </button>
              <button
                type="button"
                className={`wsp-toggle-btn${mode === 'with' ? ' is-active' : ''}`}
                role="tab"
                aria-selected={mode === 'with'}
                onClick={() => setMode('with')}
              >
                With Thrico
              </button>
            </div>
          </div>

          <div className="wsp-with-hub-wrap">
            <div className="wsp-with-hub">
              <img
                src="https://thrico.com/wp-content/themes/thrico/assets/images/header-logo-white.svg"
                alt="Thrico"
                className="wsp-hub-logo"
                width="103"
                height="44"
              />
              <span className="wsp-hub-sub">Unified member profile &middot; Customer 360</span>
            </div>
          </div>

          <div className="wsp-unified-shell">
            <div className="wsp-shell-header">
              <span className="wsp-shell-badge">BUILT INTO THRICO</span>
              <span className="wsp-shell-note">
                One login &middot; one member profile &middot; data already connected
              </span>
            </div>
            <div className="wsp-tools-grid">
              {STACK_TOOLS.map(({ id, title, sub, colorClass, Icon, pills }) => (
                <div className="wsp-tool-card" key={id}>
                  <span className="wsp-card-check" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <div className={`wsp-tool-icon ${colorClass}`} aria-hidden="true">
                    <Icon size={18} />
                  </div>
                  <h3 className="wsp-tool-title">{title}</h3>
                  <p className="wsp-tool-sub">{sub}</p>
                  <div className="wsp-own-tags">
                    <span className="wsp-own-pill">own login</span>
                    <span className="wsp-own-pill">own data</span>
                  </div>
                  <div className="wsp-module-tags">
                    {pills.map((pill) => (
                      <span className="wsp-module-pill" key={pill}>
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="wsp-kpis-grid">
            {kpis.map((kpi) => (
              <div className="wsp-kpi-box" key={kpi.label}>
                <strong className="wsp-kpi-num">{kpi.num}</strong>
                <span className="wsp-kpi-label">{kpi.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Interactive Stack Cost Calculator */}
        <div className="wsp-calc-section">
          <div className="wsp-calc-left">
            <div className="wsp-calc-head-row">
              <h3 className="wsp-calc-heading">What does your stack cost today?</h3>
              <div className="wsp-currency-bar" id="wspCurrencyBar" role="group" aria-label="Select currency">
                {Object.entries(CURRENCIES).map(([code, cur]) => (
                  <button
                    key={code}
                    type="button"
                    className={`wsp-currency-btn${currency === code ? ' is-active' : ''}`}
                    aria-pressed={currency === code}
                    onClick={() => setCurrency(code)}
                  >
                    {cur.label}
                  </button>
                ))}
              </div>
            </div>
            <p className="wsp-calc-desc">
              Tick the tools you pay for and enter your monthly spend. Figures start as examples;
              change them to yours.
            </p>

            <div className="wsp-calc-inputs-grid" id="wspCalcInputs">
              {STACK_TOOLS.map((tool) => {
                const isChecked = Boolean(selectedTools[tool.id]);
                const val = getDisplayVal(tool.id);
                return (
                  <div
                    key={tool.id}
                    className={`wsp-calc-row${!isChecked ? ' is-unchecked' : ''}`}
                  >
                    <label className="wsp-check-label">
                      <input
                        type="checkbox"
                        className="wsp-tool-check"
                        checked={isChecked}
                        onChange={() => handleToggleTool(tool.id)}
                      />
                      <span className="wsp-custom-check" aria-hidden="true" />
                      <span className="wsp-tool-name">{tool.title}</span>
                    </label>
                    <div className="wsp-price-field">
                      <span className={`wsp-rupee${cfg.spaced ? ' is-code' : ''}`}>{cfg.symbol}</span>
                      <input
                        type="number"
                        className="wsp-spend-input"
                        value={val}
                        min="0"
                        step={cfg.step}
                        aria-label={`${tool.title} monthly spend`}
                        onFocus={() => {
                          if (!isChecked) handleToggleTool(tool.id);
                        }}
                        onChange={(e) => handleSpendChange(tool.id, e.target.value)}
                      />
                      <div className="wsp-step-controls">
                        <button
                          type="button"
                          className="wsp-step-btn is-up"
                          aria-label={`Increase ${tool.title} spend`}
                          title="Increase"
                          onClick={() => handleStep(tool.id, 1)}
                        >
                          <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                            <path d="M2.5 7.5L6 4L9.5 7.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className="wsp-step-btn is-down"
                          aria-label={`Decrease ${tool.title} spend`}
                          title="Decrease"
                          onClick={() => handleStep(tool.id, -1)}
                        >
                          <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                            <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="wsp-summary-card">
            <div className="wsp-summary-eyebrow">YOUR SEPARATE STACK</div>
            <div className="wsp-summary-monthly">
              <strong id="wspTotalMonthly">{formatMoney(totalMonthly, currency)}</strong>
              <span>per month</span>
            </div>
            <div className="wsp-summary-yearly" id="wspTotalYearly">
              {formatMoney(totalMonthly * 12, currency)} per year
            </div>

            <div className="wsp-summary-stats">
              <div className="wsp-summary-stat">
                <strong id="wspStatTools">{activeCount}</strong>
                <span>tools</span>
              </div>
              <div className="wsp-summary-stat">
                <strong id="wspStatIntegrations">{integrationsCount}</strong>
                <span>integrations</span>
              </div>
              <div className="wsp-summary-stat">
                <strong id="wspStatLogins">{activeCount}</strong>
                <span>logins</span>
              </div>
            </div>

            <p className="wsp-summary-copy">
              On Thrico all of this is one plan, one login and one member profile, with the data
              already connected.
            </p>

            <a
              href="/contact-us"
              className="wsp-quote-btn"
              onClick={(e) => {
                if (setCurrentPage) {
                  e.preventDefault();
                  setCurrentPage('contact-us');
                }
              }}
            >
              Get my Thrico quote
            </a>
            <p className="wsp-summary-note">
              Estimate only. Your Thrico price depends on plan and members.
            </p>
          </div>
        </div>

        {/* 3. 10-Row Module & Shared-Data Comparison Table */}
        <div className="wsp-table-card">
          <table className="wsp-compare-table">
            <thead>
              <tr>
                <th className="wsp-col-pay">You pay separately for</th>
                <th className="wsp-col-rep">Replaced by Thrico</th>
                <th className="wsp-col-gain">What you gain from shared data</th>
              </tr>
            </thead>
            <tbody>
              {STACK_TOOLS.map(({ id, colorClass, Icon, title, sub, pills, gain }) => (
                <tr key={id}>
                  <td className="wsp-col-pay">
                    <div className="wsp-row-cat">
                      <span className={`wsp-tool-icon ${colorClass}`} aria-hidden="true">
                        <Icon size={17} />
                      </span>
                      <div>
                        <strong>{title}</strong>
                        <span>{sub}</span>
                      </div>
                    </div>
                  </td>
                  <td className="wsp-col-rep" data-label="Replaced by Thrico">
                    <div className="wsp-rep-pills">
                      {pills.map((pill) => (
                        <span key={pill}>{pill}</span>
                      ))}
                    </div>
                  </td>
                  <td className="wsp-col-gain" data-label="What you gain from shared data">
                    <span className="wsp-gain-check" aria-hidden="true">
                      &#10003;
                    </span>
                    <span>{gain}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

