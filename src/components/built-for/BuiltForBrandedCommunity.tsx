'use client';

import { useEffect, useId, useMemo, useRef } from 'react';
import {
  BRANDED_COMMUNITY_CARDS,
  BRANDED_COMMUNITY_HERO,
} from '../../data/builtForVisuals';
import { scopeSvgIds } from '../../utils/builtForUtils';
import { AiFeatureHeroBandGlow } from './BuiltForSpecialSections';

const DEMO_DOMAINS = [
  'yourdomain.com',
  'community.brand.io',
  'club.acme.co',
  'hub.company.com',
];

const IOS_ICON_PATH =
  'M31.342 29.624C30.7884 30.9151 30.1042 32.1462 29.3 33.298C28.224 34.8313 27.3467 35.8927 26.668 36.482C25.6187 37.446 24.4907 37.942 23.284 37.97C22.4187 37.9713 21.3773 37.7227 20.16 37.224C18.9413 36.728 17.8193 36.4807 16.794 36.482C15.7207 36.4807 14.5673 36.728 13.334 37.224C12.102 37.724 11.1053 37.986 10.344 38.01C9.18933 38.0607 8.03667 37.5513 6.886 36.482C6.15267 35.842 5.23467 34.7433 4.132 33.186C2.952 31.526 1.982 29.5987 1.222 27.404C0.408667 25.0307 0.00133333 22.7327 0 20.51C0 17.9633 0.550667 15.7687 1.652 13.926C2.48571 12.4811 3.67726 11.2751 5.112 10.424C6.52693 9.57534 8.14217 9.11838 9.792 9.1C10.712 9.10133 11.9187 9.38267 13.412 9.944C15.652 10.786 15.866 10.788 16.284 10.788C16.6 10.788 17.662 10.456 19.47 9.792C21.1753 9.17867 22.6173 8.92267 23.796 9.024C26.996 9.28 29.396 10.5433 30.996 12.814C28.136 14.5487 26.7207 16.9733 26.75 20.088C26.7767 22.5147 27.6547 24.53 29.384 26.134C30.1471 26.8661 31.0387 27.4513 32.014 27.86C31.802 28.4733 31.578 29.0613 31.342 29.624ZM24.008 0.762C24.0067 2.66333 23.314 4.436 21.93 6.08C20.258 8.032 18.238 9.162 16.048 8.984C16.0196 8.74506 16.0056 8.50463 16.006 8.264C16.006 6.438 16.798 4.486 18.212 2.888C18.916 2.08 19.8113 1.40733 20.898 0.87C21.982 0.340667 23.006 0.0506667 23.97 0C23.9967 0.256 24.0093 0.51 24.008 0.762Z';

const ANDROID_ICON_PATH =
  'M12.6611 34.7691C12.6611 35.8659 13.5564 36.7612 14.658 36.7612H16.9408V42.405C16.9408 43.8347 18.0893 45.0019 19.5002 45.0019C20.9158 45.0019 22.0596 43.8394 22.0596 42.405V36.7566H26.0439V42.4003C26.0439 43.83 27.1924 44.9972 28.6033 44.9972C30.0189 44.9972 31.1627 43.8347 31.1627 42.4003V36.7566H33.4455C34.5471 36.7566 35.4424 35.8612 35.4424 34.7644V16.2394H12.6611V34.7691ZM29.4002 6.63937L31.5049 3.59249C31.6268 3.41437 31.5986 3.17531 31.4346 3.05812C31.2705 2.94562 31.0361 3.00187 30.9143 3.17999L28.7299 6.34874C27.2908 5.78156 25.6877 5.46749 24.0049 5.46749C22.3221 5.46749 20.7189 5.78156 19.2799 6.34874L17.0955 3.18468C16.9736 3.00656 16.7393 2.94562 16.5752 3.06281C16.4111 3.17531 16.383 3.40968 16.5049 3.59718L18.6096 6.64406C15.2627 8.20031 12.9189 11.1487 12.6189 14.5941H35.4002C35.0908 11.1441 32.7424 8.19562 29.4002 6.63937ZM19.1955 11.4441C18.9461 11.4441 18.7023 11.3701 18.495 11.2316C18.2876 11.093 18.126 10.8961 18.0306 10.6657C17.9351 10.4353 17.9101 10.1817 17.9588 9.93712C18.0075 9.69252 18.1275 9.46785 18.3039 9.2915C18.4802 9.11516 18.7049 8.99506 18.9495 8.94641C19.1941 8.89776 19.4476 8.92273 19.678 9.01816C19.9085 9.1136 20.1054 9.27522 20.2439 9.48258C20.3825 9.68994 20.4564 9.93373 20.4564 10.1831C20.4556 10.5173 20.3225 10.8375 20.0862 11.0738C19.8499 11.3101 19.5297 11.4432 19.1955 11.4441ZM28.9643 11.4441C28.7149 11.4441 28.4711 11.3701 28.2637 11.2316C28.0564 11.093 27.8947 10.8961 27.7993 10.6657C27.7039 10.4353 27.6789 10.1817 27.7275 9.93712C27.7762 9.69252 27.8963 9.46785 28.0726 9.2915C28.249 9.11516 28.4737 8.99506 28.7183 8.94641C28.9629 8.89776 29.2164 8.92273 29.4468 9.01816C29.6772 9.1136 29.8741 9.27522 30.0127 9.48258C30.1512 9.68994 30.2252 9.93373 30.2252 10.1831C30.2243 10.5173 30.0912 10.8375 29.8549 11.0738C29.6186 11.3101 29.2984 11.4432 28.9643 11.4441ZM39.4361 16.1644C38.0205 16.1644 36.8768 17.3269 36.8768 18.7612V28.905C36.8768 30.3347 38.0252 31.5019 39.4361 31.5019C40.8518 31.5019 41.9955 30.3394 41.9955 28.905V18.7566C42.0002 17.3222 40.8564 16.1644 39.4361 16.1644ZM8.56426 16.1644C7.14863 16.1644 6.00488 17.3269 6.00488 18.7612V28.905C6.00488 30.3347 7.15332 31.5019 8.56426 31.5019C9.97988 31.5019 11.1236 30.3394 11.1236 28.905V18.7566C11.1236 17.3222 9.97519 16.1644 8.56426 16.1644Z';

/**
 * Shared dark Your Branded Community experience showcase with 8 micro-animated SVG cards
 * and a React-driven domain typewriter animation on #c3-domain-text.
 */
export default function BuiltForBrandedCommunity() {
  const uid = useId().replace(/:/g, '');
  const gridRef = useRef(null);

  const cards = useMemo(
    () =>
      BRANDED_COMMUNITY_CARDS.map((card, idx) => ({
        ...card,
        scopedSvg: scopeSvgIds(card.svgHtml, `sbc_${uid}_${idx}`),
      })),
    [uid]
  );

  useEffect(() => {
    const root = gridRef.current;
    if (!root) return;
    const textEl = root.querySelector('[id$="c3-domain-text"]');
    const badgeEl = root.querySelector('[id$="c3-check-badge"]');
    const cursorEl = root.querySelector('[id$="c3-cursor"]');
    if (!textEl) return;

    let domainIdx = 0;
    let charIdx = DEMO_DOMAINS[0].length;
    let deleting = true;
    let timerId = null;

    if (badgeEl) badgeEl.classList.add('pop-active');
    if (cursorEl) cursorEl.classList.add('active');

    const tick = () => {
      const current = DEMO_DOMAINS[domainIdx];
      if (!deleting) {
        charIdx++;
        textEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          if (badgeEl) badgeEl.classList.add('pop-active');
          timerId = window.setTimeout(tick, 1800);
          return;
        }
        timerId = window.setTimeout(tick, 65);
      } else {
        if (badgeEl) badgeEl.classList.remove('pop-active');
        charIdx--;
        textEl.textContent = current.slice(0, Math.max(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          domainIdx = (domainIdx + 1) % DEMO_DOMAINS.length;
          timerId = window.setTimeout(tick, 350);
          return;
        }
        timerId = window.setTimeout(tick, 35);
      }
    };

    timerId = window.setTimeout(tick, 1400);
    return () => {
      if (timerId) window.clearTimeout(timerId);
    };
  }, [cards]);

  return (
    <section className="ai-feature-wrapper security-scale" style={{ '--home-brain-bleed': 0.707 }}>
      <div className="ai-feature-panel">
        <div className="ai-feature-hero-band">
          <div className="enterprise-heading-box">
            <h2 className="enterprise-white-title">{BRANDED_COMMUNITY_HERO.title}</h2>
            <p className="text-white">{BRANDED_COMMUNITY_HERO.subtitle}</p>
          </div>
          <AiFeatureHeroBandGlow />
        </div>

        <section className="thrico-experience-section bottom-space">
          <div className="thrico-grid-wrapper">
            <div className="thrico-card thrico-hero-card">
              <div className="thrico-hero-content">
                <div className="thrico-hero-text-block">
                  <p className="thrico-hero-desc text-white">
                    Create a fully branded customer community across:
                    <br />
                    Web · Mobile · Email
                  </p>
                  <a
                    href={BRANDED_COMMUNITY_HERO.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-get-started"
                  >
                    {BRANDED_COMMUNITY_HERO.ctaText}
                  </a>
                </div>

                <div className="thrico-hero-footer">
                  <span className="thrico-platform-label">USE ANYWHERE</span>
                  <div className="thrico-platform-badges">
                    <div className="thrico-badge">
                      <svg width="13" height="15" viewBox="0 0 33 39" fill="none" aria-hidden="true">
                        <path d={IOS_ICON_PATH} fill="currentColor" />
                      </svg>
                      IOS
                    </div>
                    <div className="thrico-badge">
                      <svg width="14" height="14" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                        <path d={ANDROID_ICON_PATH} fill="currentColor" />
                      </svg>
                      ANDROID
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="thrico-hero-visual"
                style={{ alignItems: 'center', justifyContent: 'center', padding: '20px' }}
              >
                <img
                  src={BRANDED_COMMUNITY_HERO.previewImg}
                  alt={BRANDED_COMMUNITY_HERO.previewAlt}
                  className="thrico-hero-img"
                />
              </div>
            </div>

            <section className="brandcomunity-section brandcomunity brandcommunity-section brandcommunity">
              <div className="brandcomunity-grid brandcommunity-grid" ref={gridRef}>
                {cards.map((card, idx) => (
                  <div
                    className={card.cardClass}
                    id={card.hasDynamicDomain ? 'card-domain' : undefined}
                    key={idx}
                  >
                    <div className={card.glowClass} />
                    <div className="card-header">
                      <h2 className="card-title">{card.title}</h2>
                      <p className="card-subtitle">{card.subtitle}</p>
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
        </section>
      </div>
    </section>
  );
}
