'use client';

import React from 'react';
import {
  CheckCircle2,
  Compass,
  HeartHandshake,
  Key,
  Lightbulb,
  Scale,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import '../styles/about-page.css';

const CORE_VALUES = [
  { number: '01', title: 'Trust', desc: 'Build relationships that last', colorClass: 'icon-purple', Icon: ShieldCheck },
  { number: '02', title: 'Community', desc: 'People first, always', colorClass: 'icon-pink', Icon: Users },
  { number: '03', title: 'Purpose', desc: 'Create meaningful impact', colorClass: 'icon-amber', Icon: Target },
  { number: '04', title: 'Integrity', desc: 'Do what’s right', colorClass: 'icon-blue', Icon: Scale },
  { number: '05', title: 'Innovation', desc: 'Keep building what’s next', colorClass: 'icon-rose', Icon: Lightbulb },
  { number: '06', title: 'Inclusivity', desc: 'Everyone has a place', colorClass: 'icon-yellow', Icon: HeartHandshake },
  { number: '07', title: 'Ownership', desc: 'Take responsibility, create impact', colorClass: 'icon-lavender', Icon: Key },
  { number: '08', title: 'Growth', desc: 'Learn, evolve and thrive', colorClass: 'icon-magenta', Icon: TrendingUp },
];

const JOURNEY_MILESTONES = [
  {
    num: '1',
    year: '2020',
    tagClass: 'tag-origin',
    title: 'The inspiration',
    desc: 'How a community helped saved lives during the pandemic.',
    statusClass: 'status-origin',
    statusLabel: 'Inspiration',
    Icon: CheckCircle2,
  },
  {
    num: '2',
    year: '2023',
    tagClass: 'tag-foundation',
    title: 'the re-imagination',
    desc: 'A group dreamers and doers re-imagining what a ‘thriving community platform’ could look like for brands, community builders & people.',
    statusClass: 'status-foundation',
    statusLabel: 'Ideation',
    Icon: CheckCircle2,
  },
  {
    num: '3',
    year: '2024',
    tagClass: 'tag-expansion',
    title: 'THE MVP',
    desc: 'Launched the first MVP on 29th April 2024 at India Mobile Congress 2024. Show & tell. Early community builder feedback.',
    statusClass: 'status-expansion',
    statusLabel: 'Prototype',
    Icon: Zap,
  },
  {
    num: '4',
    year: '2026',
    tagClass: 'tag-vision',
    title: 'The LAUNCH',
    desc: 'Launched Thrico on 29th April 2026. Onboarded paying customers. Continue expansion.',
    statusClass: 'status-vision',
    statusLabel: 'Scaling',
    Icon: Compass,
  },
];

function FeatureBandGlow({ idPrefix }) {
  const filterId = `${idPrefix}-filter`;
  const clipId = `${idPrefix}-clip`;

  return (
    <svg
      className="ai-feature-hero-band-glow"
      width="1070"
      height="564"
      viewBox="0 0 1070 564"
      fill="none"
      aria-hidden="true"
    >
      <g filter={`url(#${filterId})`}>
        <g clipPath={`url(#${clipId})`}>
          <g transform="matrix(-0.516138 0.136153 -0.468305 -0.233502 534.701 281.577)">
            <foreignObject x="-1171.9" y="-1171.9" width="2343.79" height="2343.79">
              <div
                xmlns="http://www.w3.org/1999/xhtml"
                style={{
                  background:
                    'conic-gradient(from 90deg,rgba(0, 145, 255, 1) 0deg,rgba(250, 36, 206, 1) 134.673deg,rgba(252, 109, 123, 1) 187.2deg,rgba(253, 154, 70, 1) 210.427deg,rgba(246, 134, 197, 1) 233.654deg,rgba(79, 185, 250, 1) 341.545deg,rgba(0, 145, 255, 1) 360deg)',
                  height: '100%',
                  width: '100%',
                  opacity: 1,
                }}
              />
            </foreignObject>
          </g>
        </g>
        <rect
          width="248.61"
          height="757.005"
          transform="matrix(1.19249e-08 -1 0.999996 0.00282895 156.2 404.81)"
        />
      </g>
      <defs>
        <filter
          id={filterId}
          x="0.000198364"
          y="-4.57764e-05"
          width="1069.4"
          height="563.152"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="78.1" result="effect1_foregroundBlur" />
        </filter>
        <clipPath id={clipId}>
          <rect
            width="248.61"
            height="757.005"
            transform="matrix(1.19249e-08 -1 0.999996 0.00282895 156.2 404.81)"
          />
        </clipPath>
      </defs>
    </svg>
  );
}

export default function AboutUsPage() {
  return (
    <div className="about-page-root">
      {/* Hero Section */}
      <section id="hero" className="solution-hero top-space bottom-space">
        <div className="solution-hero-content" id="team">
          <h1 className="hero-title">We are Thrico</h1>
          <p className="hero-subtitle">The teams behind building Thrico</p>
        </div>
        <div className="about-hero-img-wrap">
          <img
            src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22075356/team-image1-scaled.webp"
            alt="Thrico Team"
          />
        </div>
      </section>

      {/* Our Mission */}
      <section className="ai-feature-wrapper security-scale" style={{ '--home-brain-bleed': 0.911 }}>
        <div className="ai-feature-panel">
          <div className="ai-feature-hero-band">
            <div className="enterprise-heading-box">
              <h2 className="enterprise-white-title">Our Mission</h2>
              <p className="enterprise-subtitle-white">
                Power Brands &amp; Community Builders to Build Thriving Communities
              </p>
            </div>
            <FeatureBandGlow idPrefix="about-mission-glow" />
          </div>

          <div className="mission-container features-container">
            <div className="mission-left">
              <div className="mission-text text-center">
                <p>
                  Our mission is to help brands move beyond audiences and followers to build meaningful, trusted
                  and lasting relationships — creating communities where people participate, contribute, collaborate
                  and grow together.
                </p>
                <p>
                  Thrico comes from two words - thriving communities. People are at the heart of a thriving
                  community. Thrico powers brands and community builders to build thriving communities where people
                  come together around shared goals, interests &amp; purpose on a safe and secured platform.
                </p>
                <p>
                  At Thrico, we believe communities thrive when people feel connected, valued and empowered. We bring
                  together culture, content, conversations, connections, communities, collaborations, celebrations,
                  confidentiality, commerce and coins (rewards) in a unified safe and secure platform.
                </p>
                <p>Thrico is the infrastructure for gamified communities that don’t just exist, but thrive.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="v4" data-testid="cu-sign-up-overlay" />
      </section>

      {/* Our Vision */}
      <section className="top-space bottom-space">
        <div className="enterprise-heading-box">
          <h2 className="enterprise-title-main">Our Vision</h2>
          <p className="enterprise-description-text">
            To be the world’s most trusted, respected and loved company and platform for building thriving communities.
          </p>
        </div>
      </section>

      {/* Our Core Values */}
      <section className="ai-feature-wrapper security-scale" style={{ '--home-brain-bleed': 0.911 }}>
        <div className="ai-feature-panel">
          <div className="ai-feature-hero-band">
            <div className="enterprise-heading-box">
              <h2 className="enterprise-white-title">Our Core Values</h2>
              <p className="enterprise-subtitle-white">What We Believe Shapes What We Build.</p>
            </div>
            <FeatureBandGlow idPrefix="about-values-glow" />
          </div>

          <div className="values-container features-container">
            <div className="values-grid">
              {CORE_VALUES.map((item) => {
                const IconComponent = item.Icon;
                return (
                  <div key={item.number} className="value-card">
                    <div className="value-header">
                      <div className={`value-icon ${item.colorClass}`}>
                        <IconComponent size={24} aria-hidden="true" />
                      </div>
                      <span className="value-number">{item.number}</span>
                    </div>
                    <h3 className="value-title">{item.title}</h3>
                    <p className="value-desc">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="v4" data-testid="cu-sign-up-overlay" />
      </section>

      {/* Our Journey */}
      <section className="top-space bottom-space">
        <div className="journey-wrapper features-container">
          <div className="enterprise-heading-box">
            <h2 className="enterprise-title-main">Our Journey</h2>
            <p className="enterprise-description-text">
              Thrico began with a question: What if organizations could truly own the relationship with their
              communities?
            </p>
          </div>

          <div className="journey-grid">
            {JOURNEY_MILESTONES.map((step) => {
              const FooterIcon = step.Icon;
              return (
                <div key={step.num} className="journey-card">
                  <div>
                    <div className="journey-card-top">
                      <span className="journey-num-badge">{step.num}</span>
                      <span className={`journey-category-tag ${step.tagClass}`}>{step.year}</span>
                    </div>
                    <div className="journey-card-body">
                      <h4 className="journey-card-title">{step.title}</h4>
                      <p className="journey-card-desc">{step.desc}</p>
                    </div>
                  </div>
                  <div className={`journey-card-footer ${step.statusClass}`}>
                    <FooterIcon size={15} aria-hidden="true" />
                    <span>{step.statusLabel}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

