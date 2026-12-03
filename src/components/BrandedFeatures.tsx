'use client';

import React, { useState } from 'react';

const BRAND_THEMES = [
  { id: 'indigo', className: 'is-indigo', label: 'Indigo Purple Brand Theme' },
  { id: 'pink', className: 'is-pink', label: 'Pink Rose Brand Theme' },
  { id: 'dark', className: 'is-dark', label: 'Obsidian Dark Brand Theme' },
];

const MOBILE_APP_ITEMS = [
  'iOS & Android in your name',
  'Push notifications',
  'Custom navigation',
  'We handle App Store submission',
];

const WEBSITE_ITEMS = [
  'Your custom domain',
  'Website & landing page builder',
  'SEO & analytics',
  'Community web portal',
];

const PHONE_FEED_ITEMS = [
  { dotClass: 'is-d1', text: 'Design Meetup · Thu' },
  { dotClass: 'is-d2', text: '+20 pts for posting' },
  { dotClass: 'is-d3', text: 'Shop: new drop' },
];

const GAMIFICATION_FEATURES = [
  'Points',
  'Badges',
  'Leaderboards',
  'Rewards',
  'Daily Streaks',
  'Games',
];

const COMMERCE_FEATURES = [
  'Community Shop',
  'Offers & Coupons',
  'Listings Marketplace',
  'Sponsors & Partners',
  'Rewards Store',
  'Payment Gateways',
];

const SHOP_CARDS = [
  {
    thumbClass: 'is-coral',
    title: 'Community Hoodie',
    subtitle: '₹1,499 or 3,500 pts',
    pill: 'Buy',
  },
  {
    thumbClass: 'is-sky',
    title: 'Workshop Pass',
    subtitle: '₹999 · 20% member offer',
    pill: 'Buy',
  },
  {
    thumbClass: 'is-lime',
    title: 'Partner Offer',
    subtitle: 'Free trial from a sponsor',
    pill: 'Claim',
  },
];

const MARKETING_FEATURES = [
  'UTM Campaigns & QR Tracking',
  'Visitor Intelligence & Attribution',
  'Branded Email Campaigns & Templates',
  'WhatsApp Campaigns, Inbox & Chatbots',
  'Push Notifications (Web, iOS & Android)',
  'Customer 360 Analytics',
];

export default function BrandedFeatures({ setCurrentPage }) {
  const [brandTheme, setBrandTheme] = useState('indigo');

  const navigate = (e, targetPage) => {
    if (setCurrentPage) {
      e.preventDefault();
      setCurrentPage(targetPage);
    }
  };

  return (
    <section className="section-thrive-home-features">
      <div className="t-container-regular">
        <div className="thrive-feature_list top-space bottom-space">
          <div className="compounding-sec-header">
            <div className="enterprise-heading-box">
              <h2 className="enterprise-title-main">Build Your Branded Community</h2>
              <p className="enterprise-description-text">
                Launch a fully white-label community with branded apps – iOS &amp; Android,
                <br /> community web portal, emails and member experiences – powered by Thrico.
              </p>
            </div>
          </div>

          {/* Card 1: Branded App + Website + Interactive Brand Kit */}
          <div
            className="thrive-feature_theme t-mod-top ob-brand-theme"
            id="obBrandCard"
            data-brand-theme={brandTheme}
          >
            <div className="thrive-feature_item ob-brand-item">
              <div className="ob-brand-grid">
                <div className="ob-brand-left">
                  <div className="thrive-feature_tag ob-eyebrow-tag">
                    <div className="thrive-feature_pill ob-eyebrow-wing" aria-hidden="true" />
                    <div className="thrive-feature_pill t-mod-active ob-eyebrow-pill">
                      <div className="t-eyebrow-text">BRANDED APP + WEBSITE</div>
                    </div>
                    <div className="thrive-feature_pill ob-eyebrow-wing is-wing-2" aria-hidden="true" />
                    <div className="thrive-feature_pill ob-eyebrow-wing is-wing-1" aria-hidden="true" />
                  </div>

                  <h3 className="t-heading-h3 t-util-text-balance ob-brand-title">
                    One Brand.
                    <br />
                    <span className="ob-brand-title-accent">Every Screen You Own.</span>
                  </h3>

                  <p className="t-text-regular t-util-text-balance ob-brand-desc">
                    Your iOS app, Android app and community website run on one platform, with one
                    login, one member profile and one brand. Change your logo or colours once and
                    every screen updates.
                  </p>

                  <div className="ob-two-cards">
                    <div className="ob-spec-card">
                      <span className="ob-spec-label">MOBILE APP</span>
                      <ul className="ob-spec-list">
                        {MOBILE_APP_ITEMS.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="ob-spec-card">
                      <span className="ob-spec-label">WEBSITE</span>
                      <ul className="ob-spec-list">
                        {WEBSITE_ITEMS.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="ob-brand-kit" aria-label="Brand kit preview controls">
                    <div className="ob-kit-left">
                      <span className="ob-spec-label ob-kit-label">BRAND KIT</span>
                      <span className="ob-yb-badge" aria-hidden="true">YB</span>
                      <div className="ob-swatches" role="group" aria-label="Choose brand colour theme">
                        {BRAND_THEMES.map((theme) => {
                          const isActive = brandTheme === theme.id;
                          return (
                            <button
                              key={theme.id}
                              type="button"
                              className={`ob-swatch ${theme.className}${isActive ? ' is-active' : ''}`}
                              aria-label={theme.label}
                              aria-pressed={isActive}
                              onClick={() => setBrandTheme(theme.id)}
                            />
                          );
                        })}
                      </div>
                    </div>
                    <span className="ob-kit-domain">community.yourbrand.com</span>
                  </div>

                  <div className="thrive-feature_btm">
                    <div className="button-group">
                      <a
                        href="https://accounts.thrico.com/sign-up"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn w-inline-block t-mod-card-dark"
                      >
                        <div>Start Free Trial</div>
                      </a>
                      <a
                        href="/contact-us"
                        className="btn w-inline-block t-mod-card-light"
                        onClick={(e) => navigate(e, 'contact-us')}
                      >
                        <div>See a Live Demo App</div>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="ob-brand-right">
                  <div className="ob-stage">
                    <div className="ob-browser-mockup">
                      <div className="ob-browser-chrome">
                        <div className="ob-chrome-dots" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </div>
                        <div className="ob-browser-url">community.yourbrand.com</div>
                      </div>
                      <div className="ob-browser-body">
                        <div className="ob-browser-topbar">
                          <span className="ob-yb-badge is-sm">YB</span>
                          <span className="ob-skeleton-nav" />
                        </div>
                        <div className="ob-browser-hero" />
                        <div className="ob-browser-lines">
                          <span className="ob-skeleton-line is-long" />
                          <span className="ob-skeleton-line is-short" />
                        </div>
                        <div className="ob-browser-tiles">
                          <div className="ob-browser-tile is-t1" />
                          <div className="ob-browser-tile is-t2" />
                          <div className="ob-browser-tile is-t3" />
                        </div>
                      </div>
                    </div>

                    <div className="ob-phone-mockup">
                      <div className="ob-phone-screen">
                        <div className="ob-phone-statusbar" aria-hidden="true">
                          <span className="ob-phone-time">9:41</span>
                          <span className="ob-phone-island" />
                          <span className="ob-phone-status-icons">
                            <svg width="10" height="8" viewBox="0 0 12 9" fill="currentColor">
                              <rect x="0" y="6" width="2" height="3" rx="0.6" />
                              <rect x="3.2" y="4" width="2" height="5" rx="0.6" />
                              <rect x="6.4" y="2" width="2" height="7" rx="0.6" />
                              <rect x="9.6" y="0" width="2" height="9" rx="0.6" />
                            </svg>
                            <svg width="14" height="8" viewBox="0 0 16 9" fill="none">
                              <rect x="0.5" y="0.5" width="13" height="8" rx="2" stroke="currentColor" strokeWidth="1" />
                              <rect x="2" y="2" width="9" height="5" rx="1" fill="currentColor" />
                              <rect x="14.5" y="2.8" width="1.5" height="3.4" rx="0.7" fill="currentColor" />
                            </svg>
                          </span>
                        </div>
                        <div className="ob-phone-header">
                          <span className="ob-yb-badge is-xs">YB</span>
                          <span className="ob-phone-brand-name">Your Brand</span>
                          <span className="ob-phone-notif" aria-hidden="true" />
                        </div>
                        <div className="ob-phone-hero" />
                        <div className="ob-phone-feed">
                          {PHONE_FEED_ITEMS.map((item) => (
                            <div className="ob-feed-item" key={item.text}>
                              <span className={`ob-feed-dot ${item.dotClass}`} />
                              <span className="ob-feed-text">{item.text}</span>
                            </div>
                          ))}
                        </div>
                        <div className="ob-phone-bottom" aria-hidden="true">
                          <div className="ob-phone-tabbar">
                            <span className="ob-phone-tab is-active">
                              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                              </svg>
                            </span>
                            <span className="ob-phone-tab">
                              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                                <line x1="16" x2="16" y1="2" y2="6" />
                                <line x1="8" x2="8" y1="2" y2="6" />
                                <line x1="3" x2="21" y1="10" y2="10" />
                              </svg>
                            </span>
                            <span className="ob-phone-tab">
                              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="8" r="6" />
                                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                              </svg>
                            </span>
                            <span className="ob-phone-tab">
                              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="8" r="4" />
                                <path d="M20 21a8 8 0 1 0-16 0" />
                              </svg>
                            </span>
                          </div>
                          <span className="ob-phone-homebar" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Gamification */}
          <div className="thrive-feature_theme t-mod-tangerine">
            <div className="thrive-feature_item">
              <div className="thrive-feature_left">
                <div className="t-util-stack-sm">
                  <div className="thrive-feature_tag">
                    <div className="thrive-feature_pill" />
                    <div className="thrive-feature_pill t-mod-active">
                      <div className="t-eyebrow-text">Gamification</div>
                    </div>
                    <div className="thrive-feature_pill" />
                    <div className="thrive-feature_pill" />
                  </div>
                  <div className="t-util-stack-rg">
                    <div className="thrive-feature_title">
                      <h3 className="t-heading-h3 t-util-text-balance">
                        {' '}Reward Participation.
                        <span className="thrive-feature_span"> Drive Engagement.</span>
                      </h3>
                    </div>
                    <div className="thrive-feature_description t-mod-two">
                      <p className="t-text-regular t-util-text-balance">
                        Turn everyday interactions into rewarding experiences that boost engagement and keep
                        members engaging.
                      </p>
                    </div>
                    <ul className="best-for-list">
                      {GAMIFICATION_FEATURES.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                    <div className="thrive-feature_description">
                      <p className="t-text-regular t-util-text-balance">
                        Turn community participation into an engaging experience with gamification.
                        Motivate members through points, badges, ranks &amp; rewards.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="thrive-feature_btm">
                  <div className="button-group">
                    <a
                      href="https://accounts.thrico.com/sign-up"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn w-inline-block t-mod-card-dark"
                    >
                      <div>Start Free Trial</div>
                    </a>
                    <a
                      href="/gamification"
                      className="btn w-inline-block t-mod-card-light"
                      onClick={(e) => navigate(e, 'gamification')}
                    >
                      <div>Explore More</div>
                    </a>
                  </div>
                </div>
              </div>
              <div className="thrive-feature_right">
                <div className="thrive-feature_img">
                  <div className="video-bg">
                    <div className="video-bg__iframe-wrapper">
                      <video
                        loop
                        muted
                        playsInline
                        preload="none"
                        className="video-bg__video"
                        autoPlay
                        src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/10113948/Reward.mp4"
                      />
                    </div>
                  </div>
                  <div className="thrive-feature_spacer">
                    <div className="thrive-feature_inside" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Commerce & Monetisation */}
          <div className="thrive-feature_theme t-mod-lime cm-commerce-theme">
            <div className="thrive-feature_item cm-commerce-item">
              <div className="cm-commerce-grid">
                <div className="cm-commerce-left">
                  <div className="thrive-feature_tag ob-eyebrow-tag">
                    <div className="thrive-feature_pill ob-eyebrow-wing" aria-hidden="true" />
                    <div className="thrive-feature_pill t-mod-active ob-eyebrow-pill">
                      <div className="t-eyebrow-text">COMMERCE &amp; MONETISATION</div>
                    </div>
                    <div className="thrive-feature_pill ob-eyebrow-wing is-wing-2" aria-hidden="true" />
                    <div className="thrive-feature_pill ob-eyebrow-wing is-wing-1" aria-hidden="true" />
                  </div>

                  <h3 className="t-heading-h3 t-util-text-balance cm-commerce-title">
                    Engaged Members.
                    <br />
                    <span className="cm-commerce-title-accent">Real Revenue.</span>
                  </h3>

                  <p className="t-text-regular t-util-text-balance cm-commerce-desc">
                    Sell, partner and reward inside the community your members already visit every day.
                    Points and cash work together, so engagement turns into purchases.
                  </p>

                  <ul className="best-for-list cm-feature-list">
                    {COMMERCE_FEATURES.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>

                  <div className="thrive-feature_btm">
                    <div className="button-group">
                      <a
                        href="https://accounts.thrico.com/sign-up"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn w-inline-block t-mod-card-dark cm-btn-primary"
                      >
                        <div>Start Free Trial</div>
                      </a>
                      <a
                        href="/solutions/commerce"
                        className="btn w-inline-block t-mod-card-light cm-btn-secondary"
                        onClick={(e) => navigate(e, 'solutions/commerce')}
                      >
                        <div>Explore More</div>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="cm-commerce-right">
                  <div className="cm-phone-mockup" aria-label="Community shop and wallet preview">
                    <div className="cm-phone-screen">
                      <div className="ob-phone-statusbar cm-phone-statusbar" aria-hidden="true">
                        <span className="ob-phone-time cm-phone-time">9:41</span>
                        <span className="ob-phone-island cm-phone-island" />
                        <span className="ob-phone-status-icons cm-phone-status-icons">
                          <svg width="11" height="8" viewBox="0 0 12 9" fill="currentColor">
                            <rect x="0" y="6" width="2" height="3" rx="0.6" />
                            <rect x="3.2" y="4" width="2" height="5" rx="0.6" />
                            <rect x="6.4" y="2" width="2" height="7" rx="0.6" />
                            <rect x="9.6" y="0" width="2" height="9" rx="0.6" />
                          </svg>
                          <svg width="15" height="8" viewBox="0 0 16 9" fill="none">
                            <rect x="0.5" y="0.5" width="13" height="8" rx="2" stroke="currentColor" strokeWidth="1" />
                            <rect x="2" y="2" width="9" height="5" rx="1" fill="currentColor" />
                            <rect x="14.5" y="2.8" width="1.5" height="3.4" rx="0.7" fill="currentColor" />
                          </svg>
                        </span>
                      </div>

                      <div className="cm-phone-body">
                        <div className="cm-phone-header">
                          <span>Shop</span>
                          <span className="cm-phone-bag" aria-hidden="true">
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                              <line x1="3" x2="21" y1="6" y2="6" />
                              <path d="M16 10a4 4 0 0 1-8 0" />
                            </svg>
                          </span>
                        </div>

                        <div className="cm-shop-filters" aria-hidden="true">
                          <span className="cm-filter-chip is-active">All</span>
                          <span className="cm-filter-chip">Merch</span>
                          <span className="cm-filter-chip">Events</span>
                          <span className="cm-filter-chip">Perks</span>
                        </div>

                        <div className="cm-shop-list">
                          {SHOP_CARDS.map((card) => (
                            <div className="cm-shop-card" key={card.title}>
                              <span className={`cm-shop-thumb ${card.thumbClass}`} aria-hidden="true" />
                              <div className="cm-shop-info">
                                <span className="cm-shop-title">{card.title}</span>
                                <span className="cm-shop-sub">{card.subtitle}</span>
                              </div>
                              <span className="cm-shop-pill">{card.pill}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="cm-phone-footer">
                        <div className="cm-phone-wallet">
                          <span className="cm-wallet-label">Wallet</span>
                          <span className="cm-wallet-pts">
                            <svg className="cm-wallet-coin" width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
                              <defs>
                                <linearGradient id="cmCoinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor="#e2e8f0" />
                                  <stop offset="100%" stopColor="#94a3b8" />
                                </linearGradient>
                              </defs>
                              <circle cx="8" cy="8" r="7" fill="url(#cmCoinGrad)" />
                              <circle cx="8" cy="8" r="4.5" fill="none" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1" />
                            </svg>
                            3,240 pts
                          </span>
                        </div>

                        <div className="ob-phone-tabbar cm-phone-tabbar" aria-hidden="true">
                          <span className="ob-phone-tab">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                            </svg>
                          </span>
                          <span className="ob-phone-tab is-active">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                              <line x1="3" x2="21" y1="6" y2="6" />
                            </svg>
                          </span>
                          <span className="ob-phone-tab">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="12" cy="8" r="6" />
                              <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                            </svg>
                          </span>
                          <span className="ob-phone-tab">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="12" cy="8" r="4" />
                              <path d="M20 21a8 8 0 1 0-16 0" />
                            </svg>
                          </span>
                        </div>

                        <span className="ob-phone-homebar cm-phone-homebar" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Omnichannel Marketing */}
          <div className="thrive-feature_theme t-mod-dragonfruit t-mod-end">
            <div className="thrive-feature_item">
              <div className="thrive-feature_left t-mod-end">
                <div className="t-util-stack-sm">
                  <div className="thrive-feature_tag">
                    <div className="thrive-feature_pill" />
                    <div className="thrive-feature_pill" />
                    <div className="thrive-feature_pill" />
                    <div className="thrive-feature_pill t-mod-active">
                      <div className="t-eyebrow-text">OMNICHANNEL MARKETING</div>
                    </div>
                  </div>
                  <div className="t-util-stack-rg">
                    <div className="thrive-feature_title">
                      <h3 className="t-heading-h3 t-util-text-balance">
                        Omnichannel Campaigns.
                        <span className="thrive-feature_span"> Full-Funnel Attribution.</span>
                      </h3>
                    </div>
                    <div className="thrive-feature_description">
                      <p className="t-text-regular t-util-text-balance">
                        Acquire, engage, and retain members across every channel with unified campaigns,
                        visitor intelligence, and 360° attribution.
                      </p>
                    </div>
                    <ul className="best-for-list">
                      {MARKETING_FEATURES.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                    <div className="thrive-feature_description">
                      <p className="t-text-regular t-util-text-balance">
                        Turn every touchpoint into measurable growth. Reach members across branded email,
                        WhatsApp, and Web, iOS &amp; Android push notifications—while tracking
                        anonymous-to-member journeys and attributing every signup and conversion from one
                        marketing hub.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="t-util-stack-lg">
                  <div className="button-group">
                    <a
                      href="https://accounts.thrico.com/sign-up"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn w-inline-block t-mod-card-dark"
                    >
                      <div>Start Free Trial</div>
                    </a>
                    <a
                      href="/solutions"
                      className="btn w-inline-block t-mod-card-light"
                      onClick={(e) => navigate(e, 'solutions')}
                    >
                      <div>Explore More</div>
                    </a>
                  </div>
                </div>
              </div>
              <div className="thrive-feature_right">
                <div className="thrive-feature_img">
                  <div className="video-bg">
                    <div className="video-bg__iframe-wrapper">
                      <video
                        loop
                        muted
                        playsInline
                        preload="none"
                        className="video-bg__video"
                        autoPlay
                        src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/09055603/email-branding.mp4"
                      />
                    </div>
                  </div>
                  <div className="thrive-feature_spacer">
                    <div className="thrive-feature_inside" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
