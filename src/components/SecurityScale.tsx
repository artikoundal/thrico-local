'use client';

import React from 'react';
import {
  AwsTileIcon,
  IntegrationRowTiles,
  SecurityCenterGlowSvg,
  SecurityHeroGlow,
  SecurityStarburstSvg,
} from './securityScaleIcons';

const SSO_PROVIDERS = [
  {
    name: 'Microsoft SSO',
    iconClass: 'icon-ms',
    icon: (
      <svg width="15" height="15" viewBox="0 0 23 23" fill="none" aria-hidden="true">
        <path d="M0 0h10.8v10.8H0z" fill="#F25022" />
        <path d="M12.2 0H23v10.8H12.2z" fill="#7FBA00" />
        <path d="M0 12.2h10.8V23H0z" fill="#00A4EF" />
        <path d="M12.2 12.2H23V23H12.2z" fill="#FFB900" />
      </svg>
    ),
  },
  {
    name: 'Google Login',
    iconClass: 'icon-google',
    active: true,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.27v3.15C3.25 21.3 7.31 24 12 24z"
        />
        <path
          fill="#FBBC05"
          d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.27C.46 8.2.01 10.04.01 12c0 1.96.45 3.8 1.26 5.42l4.01-3.15z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.7 1.27 6.58l4.01 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
        />
      </svg>
    ),
  },
  {
    name: 'SAML',
    iconClass: 'icon-saml',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3.5L3 18.5h6l3-5.5 3 5.5h6L12 3.5z" fill="#0052CC" />
        <path d="M12 8.5L8 16.5h8L12 8.5z" fill="#0065FF" />
      </svg>
    ),
  },
  {
    name: 'OAuth',
    iconClass: 'icon-oauth',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#18181b" />
        <circle cx="12" cy="12" r="8.5" stroke="#ffffff" strokeWidth="0.8" strokeDasharray="2 1.5" />
        <text
          x="12"
          y="16"
          fontSize="11"
          fontWeight="900"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          A
        </text>
      </svg>
    ),
  },
];

const SECURITY_WAVE_PATHS = [
  { cls: 'sec-l1', d: 'M 10 20 C 60 20, 80 80, 120 80', stroke: 'rgba(255,255,255,0.18)' },
  { cls: 'sec-l2', d: 'M 10 55 C 60 55, 80 90, 120 90', stroke: 'rgba(255,255,255,0.18)' },
  { cls: 'sec-l3', d: 'M 10 100 H 120', stroke: 'rgba(255,255,255,0.22)' },
  { cls: 'sec-l4', d: 'M 10 145 C 60 145, 80 110, 120 110', stroke: 'rgba(255,255,255,0.18)' },
  { cls: 'sec-l5', d: 'M 10 180 C 60 180, 80 120, 120 120', stroke: 'rgba(255,255,255,0.18)' },
  { cls: 'sec-r1', d: 'M 310 20 C 260 20, 240 80, 200 80', stroke: 'rgba(255,255,255,0.18)' },
  { cls: 'sec-r2', d: 'M 310 55 C 260 55, 240 90, 200 90', stroke: 'rgba(255,255,255,0.18)' },
  { cls: 'sec-r3', d: 'M 310 100 H 200', stroke: 'rgba(255,255,255,0.22)' },
  { cls: 'sec-r4', d: 'M 310 145 C 260 145, 240 110, 200 110', stroke: 'rgba(255,255,255,0.18)' },
  { cls: 'sec-r5', d: 'M 310 180 C 260 180, 240 120, 200 120', stroke: 'rgba(255,255,255,0.18)' },
];

const DEPLOYMENT_OPTIONS = [
  {
    key: 'cloud',
    icon: <i className="fa-solid fa-cloud-arrow-up" style={{ color: '#a855f7' }} aria-hidden="true" />,
    line1: '"Deploy on our secure,',
    line2: 'high-availability cloud"',
  },
  {
    key: 'on_premises',
    icon: <i className="fa-solid fa-city" style={{ color: '#3b82f6' }} aria-hidden="true" />,
    line1: '"Host within your infrastructure',
    line2: 'and retain full control"',
  },
  {
    key: 'private_cloud',
    icon: (
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#f97316"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    line1: '"Leverage a dedicated environment',
    line2: 'tailored to your needs"',
  },
  {
    key: 'hybrid',
    icon: <i className="fa-solid fa-cloud" style={{ color: '#14b8a6' }} aria-hidden="true" />,
    line1: '"Combine cloud flexibility with',
    line2: 'on-premise security"',
  },
  {
    key: 'managed_service',
    icon: <i className="fa-solid fa-shield-halved" style={{ color: '#a855f7' }} aria-hidden="true" />,
    line1: '"Fully managed by Thrico,',
    line2: 'so you can focus on growth"',
  },
];

export default function SecurityScale({ setCurrentPage }) {
  return (
    <section className="ai-feature-wrapper security-scale" id="security-scale">
      <div className="ai-feature-panel">
        <div className="ai-feature-hero-band">
          <div className="enterprise-heading-box">
            <h2 className="enterprise-white-title">Enterprise Ready Community Infrastructure</h2>
            <p className="enterprise-description-text text-white">
              Built for security, scalability, compliance, and seamless enterprise-wide community management.
            </p>
          </div>
          <SecurityHeroGlow />
        </div>

        <div className="security-container pb-5">
          <div className="security-card-grid">
            {/* 1. Identity & Access */}
            <div className="security-card card-identity">
              <div className="card-info">
                <h3 className="security-card-heading">Identity & Access</h3>
                <p className="security-card-desc">Secure &amp; seamless, identity &amp; access management</p>
              </div>
              <div className="security-graphic-box">
                <div className="sso-list-container">
                  {SSO_PROVIDERS.map((item) => (
                    <div
                      key={item.name}
                      className={`sso-item${item.active ? ' active-sso-item' : ''}`}
                    >
                      <div className="sso-left">
                        <span className={`sso-icon ${item.iconClass}`}>{item.icon}</span>
                        <span className="sso-name">{item.name}</span>
                      </div>
                      <i className="fa-solid fa-check sso-check" aria-hidden="true" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Security */}
            <div className="security-card card-security">
              <div className="card-info">
                <h3 className="security-card-heading">Security</h3>
                <p className="security-card-desc">Enterprise-grade data security</p>
              </div>
              <div className="security-graphic-box">
                <svg className="shield-waves-svg" viewBox="0 0 320 200" fill="none" aria-hidden="true">
                  {SECURITY_WAVE_PATHS.map((wave) => (
                    <path
                      key={wave.cls}
                      className={`sec-line ${wave.cls}`}
                      d={wave.d}
                      stroke={wave.stroke}
                      strokeWidth="1.2"
                    />
                  ))}
                </svg>

                <div className="sec-badge badge-top-left" title="User Security">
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
                    className="lucide lucide-user-shield"
                  >
                    <path d="M10 15H6a4 4 0 0 0-4 4v2" />
                    <path d="M22 17.5c0 2.499-1.75 3.749-3.83 4.474a.5.5 0 0 1-.335-.005c-2.085-.72-3.835-1.97-3.835-4.47V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                </div>

                <div className="sec-badge badge-bottom-left" title="Global Encryption">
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
                    className="lucide lucide-globe"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                    <path d="M2 12h20" />
                  </svg>
                </div>

                <div className="sec-badge badge-top-right" title="Verified Protection">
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
                    className="lucide lucide-shield"
                  >
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  </svg>
                </div>

                <div className="sec-badge badge-bottom-right" title="Data Vault">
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
                    className="lucide lucide-database"
                  >
                    <ellipse cx="12" cy="5" rx="9" ry="3" />
                    <path d="M3 5V19A9 3 0 0 0 21 19V5" />
                    <path d="M3 12A9 3 0 0 0 21 12" />
                  </svg>
                </div>

                <div className="sec-center-hub">
                  <SecurityCenterGlowSvg />
                  <div className="sec-starburst">
                    <SecurityStarburstSvg />
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Infrastructure */}
            <div className="security-card card-infra">
              <div className="card-info">
                <h3 className="security-card-heading">Infrastructure</h3>
                <p className="security-card-desc">Scalable &amp; reliable infrastructure</p>
              </div>
              <div className="security-graphic-box">
                <div className="infra-stack">
                  <div className="infra-card infra-card-4">
                    <div className="infra-left">
                      <span className="infra-icon-tile">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path
                            d="M12 3C7.58 3 4 6.58 4 11C4 13.56 5.21 15.84 7.1 17.31L7.12 17.33L8.85 15.6C7.71 14.46 7 12.82 7 11C7 8.24 9.24 6 12 6C14.76 6 17 8.24 17 11C17 12.82 16.29 14.46 15.15 15.6L16.88 17.33C18.79 15.84 20 13.56 20 11C20 6.58 16.42 3 12 3Z"
                            fill="#0080FF"
                          />
                        </svg>
                      </span>
                      <span className="infra-title">DigitalOcean</span>
                    </div>
                    <span className="status-dot" />
                  </div>

                  <div className="infra-card infra-card-3">
                    <div className="infra-left">
                      <span className="infra-icon-tile">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path
                            d="M19.35 10.04C18.67 6.59 15.64 4 12 4C9.11 4 6.6 5.64 5.35 8.04C2.34 8.36 0 10.91 0 14C0 17.31 2.69 20 6 20H19C21.76 20 24 17.76 24 15C24 12.36 21.95 10.22 19.35 10.04Z"
                            fill="#4285F4"
                          />
                        </svg>
                      </span>
                      <span className="infra-title">Google Cloud</span>
                    </div>
                    <span className="status-dot" />
                  </div>

                  <div className="infra-card infra-card-2">
                    <div className="infra-left">
                      <span className="infra-icon-tile">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="#0078D4" aria-hidden="true">
                          <path d="M13.05 2.15L2.4 17.55h7.2L16.2 2.15h-3.15zm2.55 3.3L8.85 21.85h12.75L15.6 5.45z" />
                        </svg>
                      </span>
                      <span className="infra-title">Azure</span>
                    </div>
                    <span className="status-dot" />
                  </div>

                  <div className="infra-card infra-card-1">
                    <div className="infra-left">
                      <span className="infra-icon-tile">
                        <AwsTileIcon />
                      </span>
                      <span className="infra-title">AWS</span>
                    </div>
                    <span className="status-dot" />
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Enterprise Readiness */}
            <div className="security-card card-ent-browser">
              <div className="card-info">
                <h3 className="security-card-heading">Enterprise Readiness</h3>
                <p className="security-card-desc">Enterprise ready for deployment &amp; scale</p>
              </div>
              <div className="security-graphic-box">
                <div className="mock-browser-window">
                  <div className="browser-header">
                    <div className="browser-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                  <div className="browser-body">
                    <div className="browser-nav">
                      <i className="fa-solid fa-arrow-left" aria-hidden="true" />
                      <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                      <i className="fa-solid fa-rotate-right" aria-hidden="true" />
                      <div className="url-bar">
                        <i className="fa-solid fa-lock url-lock" aria-hidden="true" />
                        <span className="url-text">yourdomain.com</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 5. Deployment Options */}
            <div className="security-card card-deployment">
              <div className="card-info">
                <h3 className="security-card-heading">Deployment Options</h3>
                <p className="security-card-desc">Flexible Deployment, Your Choice</p>
              </div>
              <div className="security-graphic-box">
                <div className="deploy-terminal">
                  <div className="deploy-top-rim" />
                  <div className="deploy-header">
                    <div className="deploy-header-left">
                      <i className="fa-solid fa-cloud-arrow-up deploy-hdr-icon" aria-hidden="true" />
                      <span className="deploy-hdr-title">deployment_options</span>
                    </div>
                    <span className="deploy-hdr-comment">{'// Choose what suits you'}</span>
                  </div>
                  <div className="deploy-terminal-body">
                    <div className="deploy-terminal-list">
                      {DEPLOYMENT_OPTIONS.map((opt) => (
                        <div className="deploy-row" key={opt.key}>
                          <div className="deploy-key-box">
                            {opt.icon}
                            <span className="deploy-key">{opt.key}</span>
                          </div>
                          <span className="deploy-colon">:</span>
                          <span className="deploy-val">
                            {opt.line1}
                            <br />
                            {opt.line2}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 6. 20+ Integrations */}
            <div className="security-card card-integrations">
              <div className="card-info">
                <h3 className="security-card-heading">20+ Integrations</h3>
                <p className="security-card-desc">Works with your existing ecosystem</p>
              </div>
              <div className="security-graphic-box">
                <div className="integrations-marquee-container">
                  <div className="integ-marquee-row">
                    <div className="integ-track integ-track-left">
                      <IntegrationRowTiles row={1} />
                    </div>
                  </div>
                  <div className="integ-marquee-row">
                    <div className="integ-track integ-track-right">
                      <IntegrationRowTiles row={2} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pb-5 text-center">
          <a
            href="/built-for/enterprise"
            className="white-btn"
            onClick={(e) => {
              if (setCurrentPage) {
                e.preventDefault();
                setCurrentPage('built-for/enterprise');
              }
            }}
          >
            Explore Solutions
          </a>
        </div>
      </div>
    </section>
  );
}
