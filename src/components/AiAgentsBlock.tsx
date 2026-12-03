'use client';

import React, { useEffect, useRef, useState } from 'react';

const AI_AGENT_TABS = [
  {
    key: 'experiences',
    label: 'EXPERIENCES',
    pills: ['AI Chat', 'Chatbots', 'Voice agents', 'FormCopilot'],
    isSafety: false,
    title: 'Experiences members actually use',
    desc: 'Members chat with your AI in the app, on your website and by voice. Admins fill complex forms in one click with FormCopilot.',
    promptRole: 'MEMBER \u203A',
    promptText: 'When is the next design meetup?',
    replyRole: 'AGENT \u203A',
    replyText:
      'Thursday 6 PM at the Bengaluru hub. You attended the last 3, so I saved you a seat. Want a reminder?',
    trace: '\u21B3 tool: events.search \u00B7 120ms \u00B7 +20 points',
  },
  {
    key: 'agents',
    label: 'AGENTS',
    pills: ['Member analytics', 'Feed', 'Events', 'Surveys'],
    isSafety: false,
    title: 'Ready-made agents for every module',
    desc: 'Start from an agent built for analytics, feed, events or surveys, then tune its prompt, model and voice.',
    promptRole: 'ADMIN \u203A',
    promptText: 'Who is likely to churn this month?',
    replyRole: 'AGENT \u203A',
    replyText:
      '38 members moved from Loyal to At Risk. Most stopped attending events in October. Draft a win-back campaign?',
    trace: '\u21B3 source: customer-360 \u00B7 rfm',
  },
  {
    key: 'knowledge',
    label: 'KNOWLEDGE',
    pills: ['Your content', 'Documents', 'External sources', 'RAG'],
    isSafety: false,
    title: 'Trained on your community',
    desc: 'Agents answer from your posts, documents and connected sources, so replies stay accurate and on-brand.',
    promptRole: 'MEMBER \u203A',
    promptText: 'What is the refund policy for workshops?',
    replyRole: 'AGENT \u203A',
    replyText: 'Full refund up to 48 hours before start. After that you get event credit.',
    trace: '\u21B3 cited: Workshop Terms.pdf \u00B7 p.2',
  },
  {
    key: 'actions',
    label: 'ACTIONS',
    pills: ['Tools & APIs', 'Webhooks', 'Search only', 'Execute actions'],
    isSafety: false,
    title: 'Agents that do the work',
    desc: 'Connect your APIs and webhooks. Keep an agent in Search only mode, or let it execute actions.',
    promptRole: 'ADMIN \u203A',
    promptText: 'Give everyone who attended the summit 100 points.',
    replyRole: 'AGENT \u203A',
    replyText: '412 attendees found. Awarding 100 points each.',
    trace: '\u21B3 action: rewards.award \u00B7 webhook: crm.sync \u00B7 done',
  },
  {
    key: 'safety',
    label: 'SAFETY',
    pills: ['Guardrails', 'PII redaction', 'Evals', 'Audit log'],
    isSafety: true,
    title: 'Safe by default',
    desc: 'Guardrail policies, PII redaction, pre-launch evals and a full audit log come with every agent.',
    promptRole: 'MEMBER \u203A',
    promptText: 'My number is 98450 12345, call me',
    replyRole: 'AGENT \u203A',
    replyText: 'Thanks! I have passed your request to the team.',
    trace: '\u21B3 guardrail: PII redacted \u00B7 logged to safety audit',
  },
];

const BENTO_AGENTS = [
  {
    colorClass: 'is-blue',
    title: 'CUSTOMER 360 & MEMBER ANALYTICS',
    desc: 'Spots churn risk, tracks engagement trends and pulls RFM scores from your community.',
    tag: 'AGENT \u00B7 ANALYTICS',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
  {
    colorClass: 'is-orange',
    title: 'FEED & COMMUNITY ENGINE',
    desc: 'Writes discussion starters, announcements and polls that lift feed reach.',
    tag: 'AGENT \u00B7 CONTENT',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    colorClass: 'is-pink',
    title: 'EVENTS & RUN-OF-SHOW',
    desc: 'Builds agendas with buffer timings, polishes speaker bios and drafts promo posts.',
    tag: 'AGENT \u00B7 EVENTS',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
        <line x1="16" x2="16" y1="2" y2="6" />
        <line x1="8" x2="8" y1="2" y2="6" />
        <line x1="3" x2="21" y1="10" y2="10" />
      </svg>
    ),
  },
  {
    colorClass: 'is-emerald',
    title: 'SURVEYS & SENTIMENT',
    desc: 'Reads open-ended feedback and shows how members feel, by topic and over time.',
    tag: 'AGENT \u00B7 INSIGHTS',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
  {
    colorClass: 'is-purple',
    title: 'FORMCOPILOT',
    desc: 'Fills complex forms, agent prompts and safety rules from one sentence.',
    tag: 'AGENT \u00B7 ADMIN',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <line x1="8" x2="16" y1="8" y2="8" />
        <line x1="8" x2="16" y1="12" y2="12" />
        <line x1="8" x2="12" y1="16" y2="16" />
      </svg>
    ),
  },
  {
    colorClass: 'is-cyan',
    title: 'VOICE & TELEPHONY',
    desc: 'Branded voices for calls and announcements, including a custom clone of your ambassador.',
    tag: 'AGENT \u00B7 VOICE',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" x2="12" y1="19" y2="22" />
      </svg>
    ),
  },
];

const STRIP_CAPABILITIES = [
  { label: 'Chatbot dashboard', text: 'for every bot at a glance' },
  { label: 'Conversations inbox', text: 'with human takeover' },
  { label: 'AI moderation', text: 'for posts and comments' },
  { label: 'Usage & billing', text: 'with token top-ups' },
];

export default function AiAgentsBlock({ setCurrentPage }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const showcaseRef = useRef(null);

  useEffect(() => {
    const el = showcaseRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsVisible(entry.isIntersecting));
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isHovered || !isVisible) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % AI_AGENT_TABS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isHovered, isVisible]);

  const currentTab = AI_AGENT_TABS[activeIndex] || AI_AGENT_TABS[0];

  return (
    <div className="ai-agents-block bottom-space" id="ai-agents-community">
      <div className="aia-container">
        <div className="enterprise-heading-box aia-header-box">
          <h2 className="enterprise-white-title aia-main-title">
            AI Agents That <span className="aia-title-muted">Run Your</span>
            <br />
            Community With You
          </h2>
          <p className="enterprise-description-text aia-subtitle">
            Build, test and deploy agents trained on your community, connected to your tools, and{' '}
            <br className="d-none d-md-inline" />
            safe by default.
          </p>
        </div>

        <div
          ref={showcaseRef}
          className="aia-showcase-grid"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="aia-layers-stack" role="tablist" aria-label="AI Agent Architecture Layers">
            {AI_AGENT_TABS.map((tab, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`aia-layer-row${tab.isSafety ? ' is-safety-row' : ''}${isActive ? ' is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="aia-layer-label">{tab.label}</span>
                  <span className="aia-layer-pills">
                    {tab.pills.map((pill) => (
                      <span key={pill}>{pill}</span>
                    ))}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="aia-preview-panel" role="tabpanel">
            <div className="aia-preview-copy">
              <h3 className="aia-preview-title" id="aiaPreviewTitle">
                {currentTab.title}
              </h3>
              <p className="aia-preview-desc" id="aiaPreviewDesc">
                {currentTab.desc}
              </p>
            </div>

            <div className="aia-chat-box">
              <div className="aia-chat-line">
                <span className="aia-role-member" id="aiaRolePrompt">
                  {currentTab.promptRole}
                </span>
                <span className="aia-chat-text" id="aiaTextPrompt">
                  {currentTab.promptText}
                </span>
              </div>
              <div className="aia-chat-line">
                <span className="aia-role-agent" id="aiaRoleReply">
                  {currentTab.replyRole}
                </span>
                <span className="aia-chat-text" id="aiaTextReply">
                  {currentTab.replyText}
                </span>
              </div>
              <div className="aia-tool-trace" id="aiaToolTrace">
                {currentTab.trace}
              </div>
            </div>
          </div>
        </div>

        <div className="aia-bento-grid">
          {BENTO_AGENTS.map((agent) => (
            <div className="aia-bento-card" key={agent.title}>
              <div className={`aia-bento-icon ${agent.colorClass}`} aria-hidden="true">
                {agent.icon}
              </div>
              <h3 className="aia-bento-title">{agent.title}</h3>
              <p className="aia-bento-desc">{agent.desc}</p>
              <span className={`aia-bento-tag ${agent.colorClass}`}>{agent.tag}</span>
            </div>
          ))}
        </div>

        <div className="aia-strip-bar">
          {STRIP_CAPABILITIES.map((cap) => (
            <div className="aia-strip-item" key={cap.label}>
              <strong>{cap.label}</strong> <span>{cap.text}</span>
            </div>
          ))}
        </div>

        <div className="aia-cta-row">
          <a
            className="aia-btn-primary"
            href="/contact-us"
            onClick={(e) => {
              if (setCurrentPage) {
                e.preventDefault();
                setCurrentPage('contact-us');
              }
            }}
          >
            Build your first agent
          </a>
          <a
            className="aia-btn-secondary"
            href="https://accounts.thrico.com/sign-up"
            target="_blank"
            rel="noopener noreferrer"
          >
            Start Free Trial
          </a>
        </div>
      </div>
    </div>
  );
}

