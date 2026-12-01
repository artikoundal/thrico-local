import React, { useEffect, useState } from 'react';
import {
  Users,
  Globe,
  ShieldCheck,
  Database,
  Lock,
  Cloud,
  Server,
  Video,
  Mail,
  FileText,
  Calendar,
  MessageCircle,
  Layers,
  Wallet,
  MessageSquare,
  PhoneCall,
  Sparkles,
  Share2,
  Briefcase,
} from 'lucide-react';
import ThricoEmblem from './ThricoEmblem';

const ssoRows = [
  { name: 'Microsoft SSO', color: '#00A4EF', short: 'MS' },
  { name: 'Google Login', color: '#4285F4', short: 'G' },
  { name: 'SAML', color: '#2563EB', short: 'S' },
  { name: 'OAuth', color: '#64748B', short: 'OA' },
];

const deployRows = [
  { key: 'cloud', val: '"Deploy on our secure, high-availability cloud"' },
  { key: 'on_premises', val: '"Host within your infrastructure and retain full control"' },
  { key: 'vpc_private', val: '"Dedicated isolated subnet & regional compliance"' },
  { key: 'hybrid', val: '"Seamless identity federation with internal apps"' },
];

const integRowLeft = [
  { name: 'Meet', Icon: Video, color: '#22c55e' },
  { name: 'Mailchimp', Icon: Sparkles, color: '#eab308' },
  { name: 'Docs', Icon: FileText, color: '#e2e8f0' },
  { name: 'HubSpot', Icon: Share2, color: '#f97316' },
  { name: 'Calendar', Icon: Calendar, color: '#3b82f6' },
  { name: 'Gmail', Icon: Mail, color: '#ef4444' },
];

const integRowRight = [
  { name: 'WhatsApp', Icon: MessageCircle, color: '#22c55e' },
  { name: 'CRM', Icon: Briefcase, color: '#38bdf8' },
  { name: 'Slack', Icon: Layers, color: '#ec4899' },
  { name: 'Teams', Icon: MessageSquare, color: '#818cf8' },
  { name: 'Zoom', Icon: PhoneCall, color: '#0ea5e9' },
  { name: 'PayPal', Icon: Wallet, color: '#60a5fa' },
];

export default function SecurityScale({ setCurrentPage }) {
  const [activeSso, setActiveSso] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSso((prev) => (prev + 1) % ssoRows.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="security-compliance-section" id="security-scale">
      <div className="security-container">
        <div className="security-header text-center mx-auto">
          <h2 className="security-title">
            Enterprise Ready Community <span style={{ color: '#9ca3af' }}>Infrastructure</span>
          </h2>
          <p className="security-subtitle mx-auto">
            Built for security, scalability, compliance, and seamless enterprise-wide community management.
          </p>
        </div>

        <div className="security-card-grid">
          {/* 1. IDENTITY & ACCESS */}
          <div className="security-card card-identity">
            <div>
              <h3 className="security-card-heading">IDENTITY &amp; ACCESS</h3>
              <p className="security-card-desc">Secure &amp; seamless, identity &amp; access management</p>
            </div>
            <div className="security-graphic-box">
              <div className="sso-list-container">
                {ssoRows.map((item, idx) => {
                  const isActive = idx === activeSso;
                  return (
                    <div
                      key={item.name}
                      className={`sso-item ${isActive ? 'active-sso-item' : ''}`}
                      onClick={() => setActiveSso(idx)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="sso-left">
                        <span className="sso-icon" style={{ background: item.color, color: '#fff', fontSize: '10px', fontWeight: 700 }}>
                          {item.short}
                        </span>
                        <span className="sso-name">{item.name}</span>
                      </div>
                      <span className="sso-check">{isActive ? '✓' : ''}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. SECURITY */}
          <div className="security-card card-security">
            <div>
              <h3 className="security-card-heading">SECURITY</h3>
              <p className="security-card-desc">Enterprise-grade data security</p>
            </div>
            <div className="security-graphic-box">
              <svg className="shield-waves-svg" viewBox="0 0 320 220" fill="none">
                <path className="sec-line sec-l1" d="M72 80 Q115 80 160 110" strokeWidth="1.5" />
                <path className="sec-line sec-l2" d="M48 148 Q105 148 160 110" strokeWidth="1.5" />
                <path className="sec-line sec-r1" d="M248 62 Q205 62 160 110" strokeWidth="1.5" />
                <path className="sec-line sec-r2" d="M252 126 Q205 126 160 110" strokeWidth="1.5" />
              </svg>

              <div className="sec-badge badge-top-left">
                <Users size={15} />
              </div>
              <div className="sec-badge badge-bottom-left">
                <Globe size={15} />
              </div>
              <div className="sec-badge badge-top-right">
                <ShieldCheck size={15} />
              </div>
              <div className="sec-badge badge-bottom-right">
                <Database size={15} />
              </div>

              <div className="sec-center-hub">
                <span className="sec-corner corner-tl" />
                <span className="sec-corner corner-tr" />
                <span className="sec-corner corner-bl" />
                <span className="sec-corner corner-br" />
                <div className="sec-starburst">
                  <ThricoEmblem size={42} />
                </div>
              </div>
            </div>
          </div>

          {/* 3. INFRASTRUCTURE */}
          <div className="security-card card-infra">
            <div>
              <h3 className="security-card-heading">INFRASTRUCTURE</h3>
              <p className="security-card-desc">Scalable &amp; reliable infrastructure</p>
            </div>
            <div className="security-graphic-box">
              <div className="infra-stack">
                <div className="infra-card infra-card-4">
                  <div className="infra-left">
                    <div className="infra-icon-tile">
                      <Server size={16} color="#0080FF" />
                    </div>
                    <span className="infra-title">DigitalOcean</span>
                  </div>
                  <span className="status-dot" />
                </div>
                <div className="infra-card infra-card-3">
                  <div className="infra-left">
                    <div className="infra-icon-tile">
                      <Cloud size={16} color="#0078D4" />
                    </div>
                    <span className="infra-title">Azure</span>
                  </div>
                  <span className="status-dot" />
                </div>
                <div className="infra-card infra-card-2">
                  <div className="infra-left">
                    <div className="infra-icon-tile">
                      <Cloud size={16} color="#4285F4" />
                    </div>
                    <span className="infra-title">Google Cloud</span>
                  </div>
                  <span className="status-dot" />
                </div>
                <div className="infra-card infra-card-1">
                  <div className="infra-left">
                    <div className="infra-icon-tile">
                      <span style={{ fontSize: '10px', fontWeight: 800, color: '#111827' }}>aws</span>
                    </div>
                    <span className="infra-title">AWS</span>
                  </div>
                  <span className="status-dot" />
                </div>
              </div>
            </div>
          </div>

          {/* 4. ENTERPRISE READINESS */}
          <div className="security-card card-ent-browser" id="card-domain">
            <div>
              <h3 className="security-card-heading">ENTERPRISE READINESS</h3>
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
                    <div className="url-bar">
                      <Lock size={11} className="url-lock me-2" />
                      <span id="c3-domain-text" className="url-text">
                        yourdomain.com
                      </span>
                      <span id="c3-cursor" />
                      <span id="c3-check-badge" style={{ marginLeft: 'auto', color: '#22c55e', fontSize: '11px' }}>
                        ✓
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5. DEPLOYMENT OPTIONS */}
          <div className="security-card card-deployment">
            <div>
              <h3 className="security-card-heading">DEPLOYMENT OPTIONS</h3>
              <p className="security-card-desc">Flexible Deployment, Your Choice</p>
            </div>
            <div className="security-graphic-box">
              <div className="deploy-terminal">
                <div className="deploy-top-rim" />
                <div className="deploy-header">
                  <div className="deploy-header-left">
                    <span className="deploy-hdr-icon">&gt;_</span>
                    <span className="deploy-hdr-title">deployment_options</span>
                  </div>
                  <span className="deploy-hdr-comment">// Choose what suits you</span>
                </div>
                <div className="deploy-terminal-body">
                  <div className="deploy-terminal-list">
                    {deployRows.map((row) => (
                      <div key={row.key} className="deploy-row">
                        <div className="deploy-key-box">
                          <span className="deploy-key">{row.key}</span>
                        </div>
                        <span className="deploy-colon">:</span>
                        <span className="deploy-val">{row.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 6. 20+ INTEGRATIONS */}
          <div className="security-card card-integrations">
            <div>
              <h3 className="security-card-heading">20+ INTEGRATIONS</h3>
              <p className="security-card-desc">Works with your existing ecosystem</p>
            </div>
            <div className="security-graphic-box">
              <div className="integrations-marquee-container">
                <div className="integ-marquee-row">
                  <div className="integ-track integ-track-left">
                    {[...integRowLeft, ...integRowLeft].map(({ name, Icon: IconComp, color }, idx) => (
                      <div key={`l-${idx}`} className="integ-tile" title={name}>
                        <IconComp size={18} color={color} />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="integ-marquee-row">
                  <div className="integ-track integ-track-right">
                    {[...integRowRight, ...integRowRight].map(({ name, Icon: IconComp, color }, idx) => (
                      <div key={`r-${idx}`} className="integ-tile" title={name}>
                        <IconComp size={18} color={color} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-5">
          <a
            href="#enterprise-suite"
            className="btn btn-light rounded-pill px-4 py-2 fw-semibold"
            onClick={(e) => {
              if (setCurrentPage) {
                e.preventDefault();
                setCurrentPage('enterprise-suite');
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
