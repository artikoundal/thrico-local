'use client';

import { useId, useMemo } from 'react';
import {
  ASSOCIATIONS_LIFECYCLE_CARDS,
  D2C_FLOW_DESK_SVG,
  D2C_FLOW_MOB_SVG,
  ENTERPRISE_ARCH_DATA,
  ENTERPRISE_READY_GRID_HTML,
} from '../../data/builtForVisuals';
import BuiltForIcon from './BuiltForIcons';
import { scopeSvgIds } from '../../utils/builtForUtils';

/**
 * Reusable conic-gradient glow header backdrop inside dark .ai-feature-wrapper bands.
 */
export function AiFeatureHeroBandGlow() {
  const uid = useId().replace(/:/g, '');
  const filterId = `af_glow_filter_${uid}`;
  const clipId = `af_glow_clip_${uid}`;

  return (
    <svg
      className="ai-feature-hero-band-glow"
      width="1070"
      height="564"
      viewBox="0 0 1070 564"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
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

/**
 * D2C Brands responsive desktop & mobile community commerce flywheel illustration.
 */
export function D2CFlowDiagramSection() {
  const uid = useId().replace(/:/g, '');
  const deskSvg = useMemo(() => scopeSvgIds(D2C_FLOW_DESK_SVG, `d2cd_${uid}`), [uid]);
  const mobSvg = useMemo(() => scopeSvgIds(D2C_FLOW_MOB_SVG, `d2cm_${uid}`), [uid]);

  return (
    <>
      <div className="desktop-sec d-none d-sm-none d-md-block">
        <div className="line-sec">
          <a
            href="https://accounts.thrico.com/sign-up"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'block', width: '100%', maxWidth: '1538px' }}
            dangerouslySetInnerHTML={{ __html: deskSvg }}
          />
        </div>
      </div>
      <div className="mobile-sec d-block d-sm-block d-md-none">
        <div className="line-sec">
          <a
            href="https://accounts.thrico.com/sign-up"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'block', width: '100%' }}
            dangerouslySetInnerHTML={{ __html: mobSvg }}
          />
        </div>
      </div>
    </>
  );
}

/**
 * D2C Brands E-commerce Integration dark section (Shopify, WooCommerce, Custom Store, Connected Ecosystem).
 */
export function EcommerceIntegrationSection({ data }) {
  if (!data) return null;
  return (
    <section className="ai-feature-wrapper security-scale" style={{ '--home-brain-bleed': 0.856 }}>
      <div className="ai-feature-panel">
        <div className="ai-feature-hero-band">
          <div className="enterprise-heading-box">
            <h2 className="enterprise-white-title">{data.title}</h2>
            <p className="enterprise-description-text text-white">{data.subtitle}</p>
          </div>
          <AiFeatureHeroBandGlow />
        </div>

        <section className="thrico-experience-section bottom-space">
          <div className="thrico-grid-wrapper">
            <div className="box-card-container">
              <div className="box-card">
                {data.tiles.map((tile, idx) => (
                  <div className="box-card-tile" key={idx}>
                    <div className="box-card-header">
                      <div className={`box-card-icon-wrap ${tile.iconWrapClass || ''}`}>
                        <BuiltForIcon name={tile.icon} />
                      </div>
                      <h4 className="box-card-title">{tile.title}</h4>
                      <p className="thrico-card-desc">{tile.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

/**
 * Creators Monetization 6-card grid section.
 */
export function CreatorMonetizationSection({ data }) {
  if (!data) return null;
  return (
    <section className="bottom-space">
      <div className="thrico-outcomes-section">
        <div className="enterprise-heading-box">
          <h2 className="enterprise-title-main">{data.title}</h2>
          <p className="enterprise-description-text">{data.subtitle}</p>
        </div>
        <div className="audience-features-grid">
          {data.items.map((item, idx) => (
            <div className="compounding-sec-grid-item" key={idx}>
              <div className="compounding-sec-icon compounding-sec-icon-context">
                <BuiltForIcon name={item.icon} className={item.iconClass || ''} />
              </div>
              <div className="icon-content">
                <h3 className="loop-icon-heading">{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Associations Membership Management dark lifecycle cards section.
 */
export function AssociationsLifecycleSection({ data }) {
  const uid = useId().replace(/:/g, '');
  const cards = useMemo(
    () =>
      ASSOCIATIONS_LIFECYCLE_CARDS.map((card, idx) => ({
        ...card,
        scopedSvg: scopeSvgIds(card.svgHtml, `alc_${uid}_${idx}`),
      })),
    [uid]
  );

  if (!data) return null;
  return (
    <section className="ai-feature-wrapper security-scale" style={{ '--home-brain-bleed': 0.72 }}>
      <div className="ai-feature-panel">
        <div className="ai-feature-hero-band">
          <div className="enterprise-heading-box">
            <h2 className="enterprise-white-title">{data.title}</h2>
            <p className="enterprise-description-text text-white">{data.subtitle}</p>
          </div>
          <AiFeatureHeroBandGlow />
        </div>

        <div className="security-container bottom-space">
          <section className="gami-section gami-lifecycle-section">
            <div className="bg-ambient" />
            <div className="lifecycle-grid">
              {cards.map((card, idx) => (
                <div className={`lifecycle-card ${card.cardClass}`} key={idx}>
                  <div className="card-glow-bg" />
                  <div className="card-header">
                    <h2 className="card-title">{card.title}</h2>
                    <p
                      className="card-flow"
                      dangerouslySetInnerHTML={{ __html: card.flowHtml }}
                    />
                  </div>
                  <div
                    className="card-visual-wrapper"
                    dangerouslySetInnerHTML={{ __html: card.scopedSvg }}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}

/**
 * Enterprise Ready Community Infrastructure dark 6-card band.
 */
export function EnterpriseReadySection({ data, setCurrentPage }) {
  const uid = useId().replace(/:/g, '');
  const scopedGridHtml = useMemo(
    () => scopeSvgIds(ENTERPRISE_READY_GRID_HTML, `er_${uid}`),
    [uid]
  );

  if (!data) return null;

  const handleSolutions = (e) => {
    if (setCurrentPage) {
      e.preventDefault();
      setCurrentPage('solutions');
    }
  };

  return (
    <section className="ai-feature-wrapper security-scale" style={{ '--home-brain-bleed': 0.641 }}>
      <div className="ai-feature-panel">
        <div className="ai-feature-hero-band">
          <div className="enterprise-heading-box">
            <h2 className="enterprise-white-title">
              {data.titleLine1} <br />
              {data.titleLine2}
            </h2>
            <p className="enterprise-description-text text-white">{data.subtitle}</p>
          </div>
          <AiFeatureHeroBandGlow />
        </div>

        <div className="security-container bottom-space">
          <div dangerouslySetInnerHTML={{ __html: scopedGridHtml }} />
          <div className="pt-5 text-center">
            <a href="/solutions" className="white-btn" onClick={handleSolutions}>
              {data.ctaText || 'Explore Solutions'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Enterprise Plug & Play integration + capability architecture diagram.
 */
export function EnterprisePlugPlaySection() {
  const uid = useId().replace(/:/g, '');
  const topConnSvg = useMemo(
    () => scopeSvgIds(ENTERPRISE_ARCH_DATA.topConnectorSvg, `earch_t_${uid}`),
    [uid]
  );
  const botConnSvg = useMemo(
    () => scopeSvgIds(ENTERPRISE_ARCH_DATA.bottomConnectorSvg, `earch_b_${uid}`),
    [uid]
  );

  return (
    <section className="enterprise-architecture-block">
      <div className="enterprise-heading-box">
        <h2 className="enterprise-title-main">{ENTERPRISE_ARCH_DATA.title}</h2>
        <p className="enterprise-subtitle-sub">{ENTERPRISE_ARCH_DATA.subtitle}</p>
        <p className="enterprise-description-text">{ENTERPRISE_ARCH_DATA.desc}</p>
      </div>

      <div className="enterprise-architecture-container">
        <div className="enterprise-architecture-inner">
          <div className="enterprise-integration-grid">
            {ENTERPRISE_ARCH_DATA.topTierNodes.map((node, idx) => (
              <div className="enterprise-node-card" key={idx}>
                <div className="enterprise-card-badge">
                  <BuiltForIcon name={node.lucide} />
                </div>
                <span className="enterprise-card-title">{node.title}</span>
              </div>
            ))}
          </div>

          <div
            className="enterprise-connector-wrapper"
            style={{ height: '60px' }}
            dangerouslySetInnerHTML={{ __html: topConnSvg }}
          />

          <div className="enterprise-mobile-branch">
            <div className="enterprise-mobile-path" />
            <div className="enterprise-mobile-dot" />
          </div>

          <div className="enterprise-hub-wrapper">
            <div className="enterprise-hub-box">
              <img
                src={ENTERPRISE_ARCH_DATA.hubLogoSrc}
                alt="Thrico Rotating Logo"
                className="enterprise-hub-logo-img"
              />
            </div>
          </div>

          <div className="enterprise-mobile-branch">
            <div className="enterprise-mobile-dot" />
            <div className="enterprise-mobile-path" />
          </div>

          <div
            className="enterprise-connector-wrapper"
            style={{ height: '60px' }}
            dangerouslySetInnerHTML={{ __html: botConnSvg }}
          />

          <div className="enterprise-capability-grid">
            {ENTERPRISE_ARCH_DATA.bottomTierNodes.map((node, idx) => (
              <div className="enterprise-node-card" key={idx}>
                <div className="enterprise-card-badge">
                  <BuiltForIcon name={node.lucide} />
                </div>
                <span className="enterprise-card-title">{node.title}</span>
              </div>
            ))}
          </div>

          <div className="enterprise-callout-banner">
            <div className="enterprise-banner-badge">
              <BuiltForIcon name={ENTERPRISE_ARCH_DATA.calloutIcon} />
            </div>
            <div className="enterprise-banner-headline">
              {ENTERPRISE_ARCH_DATA.calloutBefore}{' '}
              <strong>{ENTERPRISE_ARCH_DATA.calloutStrong} </strong>
              {ENTERPRISE_ARCH_DATA.calloutAfter}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Enterprise Integrations dual-direction logo marquee dark band.
 */
export function EnterpriseIntegrationsSection({ data, onBookDemoClick }) {
  if (!data) return null;
  const row1 = [...data.row1, ...data.row1];
  const row2 = [...data.row2, ...data.row2];

  const handleGetStarted = (e) => {
    if (onBookDemoClick) {
      e.preventDefault();
      onBookDemoClick();
    }
  };

  return (
    <section className="ai-feature-wrapper security-scale" style={{ '--home-brain-bleed': 0.876 }}>
      <div className="ai-feature-panel">
        <div className="ai-feature-hero-band">
          <div className="enterprise-heading-box">
            <h2 className="enterprise-white-title">{data.title}</h2>
            <p className="enterprise-subtitle-white">{data.subtitle}</p>
            <p className="enterprise-description-text text-white">{data.desc}</p>
          </div>
          <AiFeatureHeroBandGlow />
        </div>

        <div className="security-container bottom-space">
          <div className="integrations-card">
            <div className="integrations-info-panel">
              <h3>{data.panelTitle}</h3>
              <p className="enterprise-description-text text-white">{data.panelDesc}</p>
              <a
                href={data.ctaHref || '#built-for-demo'}
                className="btn-get-started"
                onClick={handleGetStarted}
              >
                {data.ctaText || 'Get started'}
              </a>
            </div>

            <div className="integrations-slider-panel">
              <div className="integ-marquee-viewport">
                <div className="integ-marquee-line integ-scroll-left">
                  <div className="integ-marquee-stream">
                    {row1.map((logo, idx) => (
                      <div className="integ-logo-box" key={idx}>
                        <img src={logo.src} alt={logo.alt} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="integ-marquee-line integ-scroll-right">
                  <div className="integ-marquee-stream">
                    {row2.map((logo, idx) => (
                      <div className="integ-logo-box" key={idx}>
                        <img src={logo.src} alt={logo.alt} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <p className="enterprise-description-text slider-footer-text text-white">
                {data.footerText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
