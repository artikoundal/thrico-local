'use client';

import React from 'react';
import './Footer.css';

export default function Footer({ setCurrentPage }) {
  const handleNav = (e, page) => {
    e.preventDefault();
    if (setCurrentPage) {
      setCurrentPage(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="thrico-footer">
      {/* Footer Middle Section (Community Banner) */}
      <section className="footer-middle-sec">
        <div className="hero-banner footer-cta-banner">
          {/* Central Hero Content */}
          <div className="footer-cta-content">
            <h2 className="footer-cta-title">Build Thriving Communities</h2>
            <p className="footer-cta-subtitle">
              Launch your branded community with gamification,{' '}
              <br />
              Customer 360 and AI agents in one platform.
            </p>
            <div className="footer-cta-actions">
              <a
                className="footer-cta-btn-dark"
                href="/contact-us"
                onClick={(e) => handleNav(e, 'contact-us')}
              >
                Book A Demo
              </a>
              <a
                href="https://accounts.thrico.com/sign-up"
                className="footer-cta-btn-light"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start Free Trial
              </a>
            </div>
          </div>

          {/* Desktop Graphic Overlay (> 768px) */}
          <div className="hero-graphic graphic-desktop">
            <svg
              viewBox="0 0 1280 454"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <clipPath id="avatar-clip">
                  <circle cx="0" cy="0" r="33.5" />
                </clipPath>
              </defs>

              {/* Left Side Dashed Orbit Circles */}
              <circle className="network-line line-flow-1" cx="44.14" cy="658.20" r="377.9" />
              <circle className="network-line line-flow-rev" cx="-115.00" cy="227.00" r="378.9" />
              <circle className="network-line line-flow-fast" cx="-40.00" cy="-252.41" r="416.37" />
              <circle className="network-line line-flow-1" cx="-170.00" cy="227.00" r="310.0" />

              {/* Right Side Dashed Orbit Circles */}
              <circle className="network-line line-flow-rev" cx="1235.86" cy="658.20" r="377.9" />
              <circle className="network-line line-flow-1" cx="1395.00" cy="227.00" r="378.9" />
              <circle className="network-line line-flow-fast" cx="1320.00" cy="-252.41" r="416.37" />
              <circle className="network-line line-flow-rev" cx="1450.00" cy="227.00" r="310.0" />

              {/* Left Track 1 Avatars */}
              <g className="avatar-node" id="left-avatar-0" transform="translate(241.0, 356.6)">
                <circle cx="0" cy="0" r="34" fill="#14141a" />
                <g clipPath="url(#avatar-clip)">
                  <image href="https://thrico.com/wp-content/uploads/2026/09/outer-13.png" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="33.75" fill="none" />
              </g>
              <g className="avatar-node" id="left-avatar-1" transform="translate(263.9, 227.0)">
                <circle cx="0" cy="0" r="34" fill="#14141a" />
                <g clipPath="url(#avatar-clip)">
                  <image href="https://thrico.com/wp-content/uploads/2026/09/outer-Circle04.png" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="33.75" fill="none" />
              </g>
              <g className="avatar-node" id="left-avatar-2" transform="translate(213.1, 37.6)">
                <circle cx="0" cy="0" r="34" fill="#14141a" />
                <g clipPath="url(#avatar-clip)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062308/outer-circle11.png" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="33.75" fill="none" />
              </g>

              {/* Left Track 2 Avatars */}
              <g className="avatar-node" id="left-avatar-3" transform="translate(49.2, 7.8)">
                <circle cx="0" cy="0" r="34" fill="#14141a" />
                <g clipPath="url(#avatar-clip)">
                  <image href="https://thrico.com/wp-content/uploads/2026/09/outer-Circle03.png" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="33.75" fill="none" />
              </g>
              <g className="avatar-node" id="left-avatar-4" transform="translate(129.4, 146.8)">
                <circle cx="0" cy="0" r="34" fill="#14141a" />
                <g clipPath="url(#avatar-clip)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062226/outer-Circle01.png" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="33.75" fill="none" />
              </g>
              <g className="avatar-node" id="left-avatar-5" transform="translate(129.4, 307.2)">
                <circle cx="0" cy="0" r="34" fill="#14141a" />
                <g clipPath="url(#avatar-clip)">
                  <image href="https://thrico.com/wp-content/uploads/2026/09/outer-Circle06.png" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="33.75" fill="none" />
              </g>
              <g className="avatar-node" id="left-avatar-6" transform="translate(49.2, 446.2)">
                <circle cx="0" cy="0" r="34" fill="#14141a" />
                <g clipPath="url(#avatar-clip)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060549/outer-Circle08.png" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="33.75" fill="none" />
              </g>

              {/* Right Track 1 Avatars */}
              <g className="avatar-node" id="avatar-0" transform="translate(1066.9, 416.5)">
                <circle cx="0" cy="0" r="34" fill="#14141a" />
                <g clipPath="url(#avatar-clip)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062939/outer-20.png" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="33.75" fill="none" />
              </g>
              <g className="avatar-node" id="avatar-1" transform="translate(1016.1, 227.0)">
                <circle cx="0" cy="0" r="34" fill="#14141a" />
                <g clipPath="url(#avatar-clip)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062658/outer-Circle18.png" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="33.75" fill="none" />
              </g>
              <g className="avatar-node" id="avatar-2" transform="translate(1066.9, 37.6)">
                <circle cx="0" cy="0" r="34" fill="#14141a" />
                <g clipPath="url(#avatar-clip)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062532/outer-Circle14.png" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="33.75" fill="none" />
              </g>

              {/* Right Track 2 Avatars */}
              <g className="avatar-node" id="avatar-3" transform="translate(1230.8, 7.8)">
                <circle cx="0" cy="0" r="34" fill="#14141a" />
                <g clipPath="url(#avatar-clip)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062359/outer-Circle12.png" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="33.75" fill="none" />
              </g>
              <g className="avatar-node" id="avatar-4" transform="translate(1150.6, 146.8)">
                <circle cx="0" cy="0" r="34" fill="#14141a" />
                <g clipPath="url(#avatar-clip)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060550/outer-Circle09.png" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="33.75" fill="none" />
              </g>
              <g className="avatar-node" id="avatar-5" transform="translate(1150.6, 307.2)">
                <circle cx="0" cy="0" r="34" fill="#14141a" />
                <g clipPath="url(#avatar-clip)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060547/outer-Circle07.png" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="33.75" fill="none" />
              </g>
              <g className="avatar-node" id="avatar-6" transform="translate(1230.8, 446.2)">
                <circle cx="0" cy="0" r="34" fill="#14141a" />
                <g clipPath="url(#avatar-clip)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060535/outer-Circle02.png" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="33.75" fill="none" />
              </g>
            </svg>
          </div>

          {/* Mobile Graphic Overlay (<= 768px) */}
          <div className="hero-graphic graphic-mobile">
            <svg viewBox="0 0 390 595" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <clipPath id="avatar-clip-mob">
                  <circle cx="0" cy="0" r="28" />
                </clipPath>
              </defs>

              <circle className="network-line line-flow-1" cx="190" cy="572" r="322" />
              <circle className="network-line line-flow-rev" cx="190" cy="658" r="261" />
              <circle className="network-line line-flow-1" cx="-180" cy="471" r="278" />
              <circle className="network-line line-flow-rev" cx="560" cy="471" r="278" />

              <line className="network-line line-flow-fast" x1="-10" y1="312" x2="105" y2="245" />
              <line className="network-line line-flow-slow" x1="-10" y1="210" x2="105" y2="272" />
              <line className="network-line line-flow-fast" x1="400" y1="312" x2="251" y2="245" />
              <line className="network-line line-flow-slow" x1="400" y1="210" x2="251" y2="272" />

              <g className="avatar-node avatar-mob" id="mob-avatar-0" transform="translate(-42,348)">
                <circle cx="0" cy="0" r="28.5" fill="#14141a" />
                <g clipPath="url(#avatar-clip-mob)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062939/outer-20.png" x="-28.5" y="-28.5" width="57" height="57" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="28.25" fill="none" />
              </g>

              <g className="avatar-node avatar-mob" id="mob-avatar-1" transform="translate(108,260)">
                <circle cx="0" cy="0" r="28.5" fill="#14141a" />
                <g clipPath="url(#avatar-clip-mob)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062658/outer-Circle18.png" x="-28.5" y="-28.5" width="57" height="57" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="28.25" fill="none" />
              </g>

              <g className="avatar-node avatar-mob" id="mob-avatar-2" transform="translate(282,263)">
                <circle cx="0" cy="0" r="28.5" fill="#14141a" />
                <g clipPath="url(#avatar-clip-mob)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062448/outer-13.png" x="-28.5" y="-28.5" width="57" height="57" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="28.25" fill="none" />
              </g>

              <g className="avatar-node avatar-mob" id="mob-avatar-3" transform="translate(60,431)">
                <circle cx="0" cy="0" r="28.5" fill="#14141a" />
                <g clipPath="url(#avatar-clip-mob)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062532/outer-Circle14.png" x="-28.5" y="-28.5" width="57" height="57" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="28.25" fill="none" />
              </g>

              <g className="avatar-node avatar-mob" id="mob-avatar-4" transform="translate(201,397)">
                <circle cx="0" cy="0" r="28.5" fill="#14141a" />
                <g clipPath="url(#avatar-clip-mob)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062308/outer-circle11.png" x="-28.5" y="-28.5" width="57" height="57" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="28.25" fill="none" />
              </g>

              <g className="avatar-node avatar-mob" id="mob-avatar-5" transform="translate(339,443)">
                <circle cx="0" cy="0" r="28.5" fill="#14141a" />
                <g clipPath="url(#avatar-clip-mob)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062226/outer-Circle01.png" x="-28.5" y="-28.5" width="57" height="57" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="28.25" fill="none" />
              </g>

              <g className="avatar-node avatar-mob" id="mob-avatar-6" transform="translate(430,556)">
                <circle cx="0" cy="0" r="28.5" fill="#14141a" />
                <g clipPath="url(#avatar-clip-mob)">
                  <image href="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060547/outer-Circle07.png" x="-28.5" y="-28.5" width="57" height="57" preserveAspectRatio="xMidYMid slice" />
                </g>
                <circle className="avatar-border" cx="0" cy="0" r="28.25" fill="none" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* Main Footer Stack */}
      <div className="thrico-footer-stack">
        <div className="thrico-bg-simulation"></div>

        <div className="thrico-card-wrapper">
          <div className="thrico-footer-card">
            <div className="thrico-footer-grid">
              {/* COMPANY */}
              <div className="thrico-col">
                <h3 className="thrico-col-header">COMPANY</h3>
                <ul className="thrico-col-list">
                  <li><a href="/" className="thrico-link" onClick={(e) => handleNav(e, 'home')}>Home</a></li>
                  <li><a href="/pricing" className="thrico-link" onClick={(e) => handleNav(e, 'pricing')}>Pricing</a></li>
                  <li><a href="/built-for/enterprise" className="thrico-link" onClick={(e) => handleNav(e, 'enterprise-suite')}>Enterprise Suite</a></li>
                  <li><a href="/gamification" className="thrico-link" onClick={(e) => handleNav(e, 'gamification')}>Gamification</a></li>
                </ul>

                <div className="thrico-download-desktop">
                  <h3 className="thrico-col-header thrico-download">DOWNLOAD</h3>
                  <ul className="thrico-col-list">
                    <li><a href="https://apps.apple.com/in/app/thrico-thriving-communities/id6745906951" target="_blank" rel="noopener noreferrer" className="thrico-link">iOS</a></li>
                    <li><a href="https://play.google.com/store/apps/details?id=com.pulseplaydigital.thrico&hl=en_IN" target="_blank" rel="noopener noreferrer" className="thrico-link">Android</a></li>
                  </ul>
                </div>
              </div>

              {/* BUILT FOR */}
              <div className="thrico-col">
                <h3 className="thrico-col-header">BUILT FOR</h3>
                <ul className="thrico-col-list">
                  <li><a href="/built-for/d2c-brands" className="thrico-link" onClick={(e) => handleNav(e, 'built-for/d2c-brands')}>D2C Brands</a></li>
                  <li><a href="/built-for/enterprise" className="thrico-link" onClick={(e) => handleNav(e, 'built-for/enterprise')}>Enterprise</a></li>
                  <li><a href="/built-for/associations" className="thrico-link" onClick={(e) => handleNav(e, 'built-for/associations')}>Associations</a></li>
                  <li><a href="/built-for/academia" className="thrico-link" onClick={(e) => handleNav(e, 'built-for/academia')}>Academia</a></li>
                  <li><a href="/built-for/creators" className="thrico-link" onClick={(e) => handleNav(e, 'built-for/creators')}>Creators</a></li>
                  <li><a href="/built-for/community-builders" className="thrico-link" onClick={(e) => handleNav(e, 'built-for/community-builders')}>Community Builders</a></li>
                </ul>
              </div>

              {/* SOLUTIONS */}
              <div className="thrico-col">
                <h3 className="thrico-col-header">SOLUTIONS</h3>
                <ul className="thrico-col-list">
                  <li><a href="/solutions/context" className="thrico-link" onClick={(e) => handleNav(e, 'solutions/context')}>Context</a></li>
                  <li><a href="/solutions/content" className="thrico-link" onClick={(e) => handleNav(e, 'solutions/content')}>Content</a></li>
                  <li><a href="/solutions/conversations" className="thrico-link" onClick={(e) => handleNav(e, 'solutions/conversations')}>Conversations</a></li>
                  <li><a href="/solutions/collaborations" className="thrico-link" onClick={(e) => handleNav(e, 'solutions/collaborations')}>Collaborations</a></li>
                  <li><a href="/solutions/communities" className="thrico-link" onClick={(e) => handleNav(e, 'solutions/communities')}>Communities</a></li>
                  <li><a href="/solutions/commerce" className="thrico-link" onClick={(e) => handleNav(e, 'solutions/commerce')}>Commerce</a></li>
                  <li><a href="/solutions/coins" className="thrico-link" onClick={(e) => handleNav(e, 'solutions/coins')}>Coins</a></li>
                  <li><a href="/solutions/confidentiality" className="thrico-link" onClick={(e) => handleNav(e, 'solutions/confidentiality')}>Confidentiality</a></li>
                  <li><a href="/solutions/care-console" className="thrico-link" onClick={(e) => handleNav(e, 'solutions/care-console')}>Care Console</a></li>
                </ul>
              </div>

              {/* RESOURCES */}
              <div className="thrico-col">
                <h3 className="thrico-col-header">RESOURCES</h3>
                <ul className="thrico-col-list">
                  <li><a href="/thriving-communities" className="thrico-link" onClick={(e) => handleNav(e, 'thriving-communities')}>Thriving Communities</a></li>
                  <li><a href="/roi-calculator" className="thrico-link" onClick={(e) => handleNav(e, 'roi-calculator')}>ROI Calculator</a></li>
                  <li><a href="/blog" className="thrico-link" onClick={(e) => handleNav(e, 'blog')}>Blog</a></li>
                  <li><a href="/blog/customer-engagement-platform" className="thrico-link" onClick={(e) => handleNav(e, 'blog/customer-engagement-platform')}>Featured Article</a></li>
                  <li><a href="/faqs" className="thrico-link" onClick={(e) => handleNav(e, 'faqs')}>FAQs</a></li>
                </ul>
              </div>

              {/* GAMIFICATION */}
              <div className="thrico-col">
                <h3 className="thrico-col-header">GAMIFICATION</h3>
                <ul className="thrico-col-list">
                  <li><a href="/gamification" className="thrico-link" onClick={(e) => handleNav(e, 'gamification')}>Gamification Engine</a></li>
                  <li><a href="/gamification" className="thrico-link" onClick={(e) => handleNav(e, 'gamification')}>Gamified Community</a></li>
                </ul>
              </div>

              {/* DOWNLOAD (MOBILE ONLY) */}
              <div className="thrico-col thrico-download-mobile">
                <h3 className="thrico-col-header">DOWNLOAD</h3>
                <ul className="thrico-col-list">
                  <li><a href="https://apps.apple.com/in/app/thrico-thriving-communities/id6745906951" target="_blank" rel="noopener noreferrer" className="thrico-link">iOS</a></li>
                  <li><a href="https://play.google.com/store/apps/details?id=com.pulseplaydigital.thrico&hl=en_IN" target="_blank" rel="noopener noreferrer" className="thrico-link">Android</a></li>
                </ul>
              </div>
            </div>

            {/* Credit Bar */}
            <div className="thrico-credit-bar">
              <div className="thrico-brand">
                <img src="https://thrico.com/wp-content/uploads/2026/08/catalyst.svg" alt="Catalyst Logo" />
                <img src="https://thrico.com/wp-content/uploads/2026/08/Inception-Program.svg" alt="Inception Program Logo" />
                <a 
                  href="https://www.producthunt.com/products/thrico-build-thriving-communities/reviews/new?utm_source=badge-product_review&utm_medium=badge&utm_source=badge-thrico-build-thriving-communities" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mobile-logo"
                >
                  <img 
                    src="https://api.producthunt.com/widgets/embed-image/v1/product_review.svg?product_id=1300244&theme=light" 
                    alt="Thrico - Gamified Community Infrastructure | Product Hunt" 
                    style={{ width: '250px', height: '54px' }} 
                    width="250" 
                    height="54"
                  />
                </a>
              </div>

              <div className="thrico-socials">
                <a href="https://www.linkedin.com/company/thrico/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg width="15" height="14" viewBox="0 0 15 14" fill="none">
                    <path d="M0.183594 4.42188H3.23235V13.5937H0.183594V4.42188Z" fill="#141415" />
                    <path d="M1.72474 0C0.681865 0 0 0.684744 0 1.58475C0 2.46491 0.661574 3.16918 1.6847 3.16918H1.70455C2.76782 3.16918 3.42951 2.46491 3.42951 1.58475C3.40965 0.684744 2.76782 0 1.72474 0Z" fill="#141415" />
                    <path d="M10.7145 4.20312C9.09683 4.20312 8.372 5.09207 7.96683 5.71714V4.41839H4.91797V13.5902H7.96672V8.46827C7.96672 8.19409 7.98658 7.92034 8.06709 7.72428C8.28747 7.17668 8.7891 6.60944 9.63134 6.60944C10.7345 6.60944 11.1758 7.45053 11.1758 8.68353V13.5902H14.2244V8.33123C14.2244 5.51402 12.7202 4.20312 10.7145 4.20312Z" fill="#141415" />
                  </svg>
                </a>
                <a href="https://www.facebook.com/thrico.official" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
                    <path d="M2.01048 7.52776C1.95815 7.52776 0.860315 7.5281 0.353982 7.5276C0.0933154 7.52743 0.000315565 7.43376 0.000315565 7.17143C-1.77682e-05 6.4976 -0.000184435 5.82376 0.000315565 5.14993C0.000482231 4.89093 0.0988155 4.7921 0.356149 4.79193C0.862482 4.7916 1.95431 4.79177 2.01048 4.79177C2.01048 4.7456 2.01031 3.77277 2.01048 3.32477C2.01081 2.66243 2.12898 2.02843 2.46548 1.44794C2.80998 0.853769 3.31131 0.446769 3.95381 0.211436C4.36531 0.0606027 4.79248 0.000436174 5.22915 0.000102841C5.77548 -0.000230492 6.32181 0.000269503 6.86831 0.0012695C7.10314 0.00160283 7.20731 0.105436 7.20781 0.341936C7.20881 0.975769 7.20881 1.6096 7.20781 2.24327C7.20748 2.48227 7.10764 2.57827 6.86748 2.58093C6.41964 2.58577 5.97148 2.58277 5.52414 2.60077C5.07231 2.60077 4.83465 2.82143 4.83465 3.2891C4.82381 3.78377 4.83015 4.27893 4.83015 4.7916C4.87248 4.7916 6.15831 4.79143 6.75931 4.7916C7.03231 4.7916 7.12564 4.88543 7.12564 5.15993C7.12564 5.8301 7.12548 6.50043 7.12498 7.1706C7.12481 7.4411 7.03714 7.52743 6.76248 7.5276C6.16148 7.52793 4.88065 7.52776 4.82465 7.52776V12.9519C4.82465 13.2411 4.73365 13.3333 4.44831 13.3333C3.75265 13.3333 3.05681 13.3334 2.36115 13.3333C2.10898 13.3333 2.01065 13.2353 2.01065 12.9831C2.01048 11.2166 2.01048 7.58976 2.01048 7.52776Z" fill="#141415" />
                  </svg>
                </a>
                <a href="https://www.instagram.com/thrico.official/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M13.2934 3.91808C13.2609 3.20844 13.1482 2.72382 12.9834 2.29982C12.8161 1.85497 12.5536 1.45204 12.2144 1.11899C11.8815 0.779832 11.4785 0.517277 11.0336 0.349836C10.6095 0.185141 10.125 0.0725307 9.41535 0.0402835C8.70439 0.00773118 8.47724 0 6.66672 0C4.8562 0 4.62904 0.00773118 3.91808 0.04008C3.20844 0.0725307 2.72392 0.185243 2.29982 0.350039C1.85497 0.517379 1.45204 0.779832 1.11899 1.11899C0.779832 1.45194 0.517277 1.85487 0.349836 2.29972C0.185141 2.72382 0.0725307 3.20844 0.0402835 3.91798C0.00773118 4.62904 0 4.8561 0 6.66662C0 8.47724 0.00773118 8.70439 0.0402835 9.41535C0.0726324 10.1249 0.185345 10.6095 0.350141 11.0336C0.51748 11.4784 0.779934 11.8814 1.11909 12.2143C1.45204 12.5535 1.85508 12.816 2.29992 12.9833C2.72392 13.1482 3.20854 13.2608 3.91818 13.2933C4.62925 13.3257 4.8563 13.3333 6.66682 13.3333C8.47734 13.3333 8.70449 13.3257 9.41546 13.2933C10.1251 13.2608 10.6096 13.1482 11.0337 12.9833C11.9292 12.637 12.6371 11.9291 12.9834 11.0336C13.1483 10.6095 13.2609 10.1249 13.2934 9.41535C13.3257 8.70429 13.3334 8.47724 13.3334 6.66672C13.3334 4.8561 13.3257 4.62904 13.2934 3.91808ZM12.0933 9.36073C12.0637 10.0108 11.955 10.3637 11.8638 10.5986C11.6395 11.1801 11.18 11.6396 10.5985 11.8639C10.3636 11.9551 10.0107 12.0638 9.36063 12.0934C8.6578 12.1255 8.44692 12.1323 6.66672 12.1323C4.88641 12.1323 4.67563 12.1255 3.97271 12.0934C3.32278 12.0638 2.96979 11.9551 2.7348 11.8639C2.44529 11.757 2.18335 11.5866 1.9683 11.3651C1.74684 11.1501 1.57645 10.8882 1.46953 10.5986C1.37829 10.3637 1.26964 10.0108 1.24004 9.36073C1.208 8.6578 1.20118 8.44692 1.20118 6.66682C1.20118 4.88661 1.208 4.67584 1.24004 3.97281C1.26974 3.32278 1.37829 2.96979 1.46953 2.7349C1.57645 2.44529 1.74694 2.18335 1.9683 1.9683C2.18335 1.74684 2.44529 1.57645 2.7349 1.46964C2.96979 1.37829 3.32278 1.26974 3.97281 1.24004C4.67574 1.208 4.88661 1.20118 6.66672 1.20118H6.66662C8.44672 1.20118 8.6576 1.208 9.36063 1.24014C10.0107 1.26974 10.3635 1.37839 10.5985 1.46964C10.888 1.57655 11.15 1.74694 11.365 1.9683C11.5865 2.18335 11.7569 2.44529 11.8637 2.7349C11.955 2.96979 12.0637 3.32278 12.0933 3.97281C12.1253 4.67574 12.1322 4.88661 12.1322 6.66672C12.1322 8.44692 12.1254 8.6577 12.0933 9.36073Z" fill="#141415" />
                    <path d="M6.66557 3.24609C4.77489 3.24609 3.24219 4.7789 3.24219 6.66958C3.24219 8.56026 4.77489 10.093 6.66557 10.093C8.55636 10.093 10.0891 8.56026 10.0891 6.66958C10.0891 4.7789 8.55636 3.24609 6.66557 3.24609ZM6.66557 8.89179C5.43835 8.89169 4.44337 7.8968 4.44347 6.66948C4.44347 5.44226 5.43835 4.44727 6.66568 4.44727C7.893 4.44738 8.88788 5.44226 8.88788 6.66948C8.88788 7.8968 7.8929 8.89179 6.66557 8.89179Z" fill="#141415" />
                    <path d="M11.0258 3.10867C11.0258 3.55047 10.6677 3.90864 10.2259 3.90864C9.78396 3.90864 9.42578 3.55047 9.42578 3.10867C9.42578 2.66677 9.78396 2.30859 10.2259 2.30859C10.6677 2.30859 11.0258 2.66677 11.0258 3.10867Z" fill="#141415" />
                  </svg>
                </a>
                <a href="https://x.com/thrico_official" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M9.27108 7.13794L14.2347 1.49219H13.0585L8.74857 6.39432L5.30625 1.49219H1.33594L6.5414 8.90508L1.33594 14.8255H2.51223L7.06362 9.6487L10.699 14.8255H14.6693L9.27079 7.13794H9.27108ZM7.65999 8.97039L7.13257 8.23223L2.93606 2.35864H4.74277L8.1294 7.09881L8.65683 7.83697L13.059 13.9985H11.2523L7.65999 8.97067V8.97039Z" fill="#141415" />
                  </svg>
                </a>
                <a href="https://www.youtube.com/@thrico.official" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
                    <path d="M18.6602 2.08737C18.4405 1.27118 17.797 0.627811 16.981 0.408026C15.49 0 9.52618 0 9.52618 0C9.52618 0 3.56249 0 2.07153 0.392473C1.27118 0.612112 0.611967 1.27132 0.392327 2.08737C0 3.57819 0 6.67 0 6.67C0 6.67 0 9.77737 0.392327 11.2526C0.612112 12.0687 1.25548 12.7122 2.07167 12.932C3.57819 13.34 9.52633 13.34 9.52633 13.34C9.52633 13.34 15.49 13.34 16.981 12.9475C17.7972 12.7279 18.4405 12.0844 18.6603 11.2683C19.0527 9.77737 19.0527 6.6857 19.0527 6.6857C19.0527 6.6857 19.0684 3.57819 18.6602 2.08737Z" fill="#141415" />
                    <path d="M7.62109 9.52906L12.5803 6.67273L7.62109 3.81641V9.52906Z" fill="white" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="thrico-credit-bar">
              <div className="thrico-credits-text">
                <span>©2026 | Thrico - Gamified Community Infrastructure by <a href="https://pulseplaydigital.com/" target="_blank" rel="noopener noreferrer" className="brand-links">PulsePlay Digital</a></span>
              </div>
              <div className="thrico-footer-links">
                <a href="https://thrico.com/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
                <a href="https://thrico.com/terms-of-use" target="_blank" rel="noopener noreferrer">Terms of Use</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
