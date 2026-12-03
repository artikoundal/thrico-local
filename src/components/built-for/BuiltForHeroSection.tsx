'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import BuiltForIcon from './BuiltForIcons';
import { parseInlineStyle } from '../../utils/builtForUtils';
import EnterpriseTabSwitcher from './EnterpriseTabSwitcher';

function HeroSideCard({ card, containerRef }) {
  return (
    <div className="col-lg-4 col-card-side col-md-12 d-flex">
      <div className="card-enterprise w-100 d-flex flex-column">
        <div className="text-center mb-4">
          <h3 className="font-heading fw-bold fs-5 text-dark mb-1">{card.title}</h3>
          <p className="text-muted small mb-0">{card.subtitle}</p>
        </div>

        <div className="row text-center g-2 mb-4">
          {(card.items || []).map((item, idx) => (
            <div className="col-4" key={idx}>
              <div className="icon-badge-blue">
                <BuiltForIcon name={item.icon} style={{ width: '18px', height: '18px' }} />
              </div>
              <div className="feature-item-title">{item.title}</div>
              <div className="feature-item-desc">{item.desc}</div>
            </div>
          ))}
        </div>

        <div className="visual-banner-box mt-auto py-2">
          <div className="avatar-floating-container" ref={containerRef}>
            {card.avatarImg && (
              <img
                src={card.avatarImg}
                alt={card.avatarAlt || 'Avatar'}
                className="avatar-circle-img"
              />
            )}
            {(card.badges || []).map((badge, idx) => (
              <div className={`floating-icon-badge ${badge.pos}`} key={idx}>
                <img src={badge.src} alt={badge.alt || 'Badge'} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroCenterCard({ card, onBookDemoClick }) {
  const handleDemo = (e) => {
    if (onBookDemoClick) {
      e.preventDefault();
      onBookDemoClick();
    }
  };

  return (
    <div className="col-lg-4 col-card-center col-md-12 d-flex">
      <div className="card-featured-gradient w-100 d-flex flex-column">
        <div className="text-center mb-3">
          <h3 className="font-heading fw-bold fs-5 text-white mb-1">{card.title}</h3>
          <p className="text-white small mb-0">{card.subtitle}</p>
        </div>

        <div className="inner-engagement-layer my-auto">
          <h4 className="font-heading fw-bold text-center fs-6 text-dark mb-3">
            {card.layerTitle}
          </h4>
          <div className="row g-2 text-center">
            {(card.boxes || []).map((box, idx) => (
              <div className="col-6 col-lg-3" key={idx}>
                <div className="engagement-box">
                  <div className="icon-badge-blue mb-1">
                    <BuiltForIcon name={box.icon} style={{ width: '18px', height: '18px' }} />
                  </div>
                  <div className="feature-item-title">{box.title}</div>
                  <div className="feature-item-desc">{box.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="d-flex flex-row flex-md-row justify-content-center align-items-center gap-3 mt-4">
          <a
            className="thrico-btns"
            href="https://accounts.thrico.com/sign-up"
            target="_blank"
            rel="noopener noreferrer"
          >
            Start Free Trial
          </a>
          <a
            href="#built-for-demo"
            className="white-btn"
            onClick={handleDemo}
          >
            Book A Demo
          </a>
        </div>
      </div>
    </div>
  );
}

function FlowGrid({ flow, activeKey, onBookDemoClick }) {
  const floatRefs = useRef([]);

  useEffect(() => {
    const els = floatRefs.current.filter(Boolean);
    if (!els.length) return;
    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('in-view'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    els.forEach((el) => {
      el.classList.remove('in-view');
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [activeKey]);

  const cards = flow?.cards || [];
  const leftCard = cards[0];
  const centerCard = cards[1];
  const rightCard = cards[2];
  const outcomesBar = flow?.outcomesBar || [];

  return (
    <>
      <div className="row g-4 align-items-stretch justify-content-center position-relative mb-4">
        {leftCard && (
          <HeroSideCard
            card={leftCard}
            containerRef={(el) => {
              floatRefs.current[0] = el;
            }}
          />
        )}

        <div className="col-12 col-lg-auto d-flex align-items-center justify-content-center px-0 position-absolute arrow-connector-left">
          <ArrowRight
            className="text-danger d-none d-lg-block"
            style={{ width: '24px', height: '24px', strokeWidth: 3 }}
            aria-hidden="true"
          />
          <ArrowDown
            className="text-danger d-block d-lg-none"
            style={{ width: '24px', height: '24px', strokeWidth: 3 }}
            aria-hidden="true"
          />
        </div>

        {centerCard && <HeroCenterCard card={centerCard} onBookDemoClick={onBookDemoClick} />}

        <div className="col-12 col-lg-auto d-flex align-items-center justify-content-center px-0 position-absolute arrow-connector-right">
          <ArrowRight
            className="text-danger d-none d-lg-block"
            style={{ width: '24px', height: '24px', strokeWidth: 3 }}
            aria-hidden="true"
          />
          <ArrowDown
            className="text-danger d-block d-lg-none"
            style={{ width: '24px', height: '24px', strokeWidth: 3 }}
            aria-hidden="true"
          />
        </div>

        {rightCard && (
          <HeroSideCard
            card={rightCard}
            containerRef={(el) => {
              floatRefs.current[1] = el;
            }}
          />
        )}
      </div>

      {outcomesBar.length > 0 && (
        <div className="row mt-4">
          <div className="col-12">
            <div className="card-outcomes">
              <div className="outcomes-items-container">
                {outcomesBar.map((item, idx) => (
                  <Fragment key={idx}>
                    {idx > 0 && <div className="outcome-divider" />}
                    <div className="outcome-item">
                      <div
                        className={`outcome-icon-badge ${item.bgClass || ''}`}
                        style={parseInlineStyle(item.style)}
                      >
                        {item.icon ? (
                          <BuiltForIcon name={item.icon} style={parseInlineStyle(item.iconStyle)} />
                        ) : item.svg ? (
                          <span
                            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                            dangerouslySetInnerHTML={{ __html: item.svg }}
                          />
                        ) : null}
                      </div>
                      <div className="outcome-text-content">
                        <h4 className="outcome-title">{item.title}</h4>
                        <p className="outcome-desc">{item.desc}</p>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/**
 * Built For hero section: H1 heading, subtitle, 3-column flow diagram, and outcomes bar.
 */
export default function BuiltForHeroSection({ hero, onBookDemoClick }) {
  const [activeTab, setActiveTab] = useState('internal');
  const flow = hero.hasTabs ? hero.tabs?.[activeTab] : hero.flow;

  return (
    <section className="enterprise-advocacy-section enterprise-section top-space">
      <div className="enterprise-container px-0">
        <div className="text-center mb-5">
          <h1 className="hero-title">
            {hero.prefix}
            <br />
            {hero.headline}
          </h1>
          <p className="hero-subtitle">{hero.subtitle}</p>
          {hero.hasTabs && (
            <EnterpriseTabSwitcher
              activeTab={activeTab}
              onChange={setActiveTab}
              prefix="journey"
            />
          )}
        </div>

        <FlowGrid
          flow={flow}
          activeKey={hero.hasTabs ? activeTab : 'single'}
          onBookDemoClick={onBookDemoClick}
        />
      </div>
    </section>
  );
}
