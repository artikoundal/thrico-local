import React, { useState, useEffect, useRef } from 'react';
import './Header.css';

export default function Header({ currentPage, setCurrentPage }) {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMobilePanel, setActiveMobilePanel] = useState('main'); // 'main' | 'built-for' | 'solutions' | 'about' | 'resources'
  const dropdownTimeoutRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 991 && mobileMenuOpen) {
        closeMobileMenu();
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        if (mobileMenuOpen) closeMobileMenu();
      }
    };
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  const handleMouseEnter = (section) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(section);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 120);
  };

  const handleNavClick = (anchor, targetPage = 'home') => {
    setActiveDropdown(null);
    closeMobileMenu();
    if (setCurrentPage) {
      setCurrentPage(targetPage);
    }
    if (targetPage === 'home' && anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openMobileMenu = () => {
    setMobileMenuOpen(true);
    setActiveMobilePanel('main');
    document.body.style.overflow = 'hidden';
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
    setTimeout(() => {
      setActiveMobilePanel('main');
    }, 400);
  };

  const navigateToPanel = (panelId) => {
    setActiveMobilePanel(panelId);
  };

  const navigateBack = () => {
    setActiveMobilePanel('main');
  };

  return (
    <header ref={headerRef} className="thrico-navbar">
      <div className={`header-menu ${activeDropdown ? 'is-dropdown-open' : ''}`}>
        <nav className="nav__container">
          <div className="nav__layout--start">
            {/* Desktop Brand Logo */}
            <a
              className="nav__brand--link"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick();
              }}
            >
              <img
                src="https://thrico.com/wp-content/uploads/2026/09/Header-logos.svg"
                alt="Thrico Logo"
              />
            </a>

            {/* Mobile Logo Outside */}
            <a
              className="mobile-logo-outside"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick();
              }}
              style={{ display: 'none' }}
            >
              <img
                src="https://thrico.com/wp-content/uploads/2026/09/Header-logos.svg"
                alt="Thrico Logo"
              />
            </a>

            {/* Desktop Top Level Nav Links */}
            <div className="nav__list--main">
              <ul className="nav__list--ul">
                {/* 1. Built For */}
                <li
                  onMouseEnter={() => handleMouseEnter('built-for')}
                  onMouseLeave={handleMouseLeave}
                >
                  <a
                    className={`nav__list--link ${activeDropdown === 'built-for' ? 'is-active' : ''}`}
                    nav-link="built-for"
                    href="#built-for"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveDropdown(activeDropdown === 'built-for' ? null : 'built-for');
                    }}
                  >
                    <div className="nav__link--pw">
                      <p className="nav__link--p nav__link--prel">Built For</p>
                      <p className="nav__link--p nav__link--pabs">Built For</p>
                    </div>
                    <span className="nav__chevron">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </a>
                </li>

                {/* 2. Solutions */}
                <li
                  onMouseEnter={() => handleMouseEnter('solutions')}
                  onMouseLeave={handleMouseLeave}
                >
                  <a
                    className={`nav__list--link ${activeDropdown === 'solutions' ? 'is-active' : ''}`}
                    nav-link="solutions"
                    href="#solutions"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveDropdown(activeDropdown === 'solutions' ? null : 'solutions');
                    }}
                  >
                    <div className="nav__link--pw">
                      <p className="nav__link--p nav__link--prel">Solutions</p>
                      <p className="nav__link--p nav__link--pabs">Solutions</p>
                    </div>
                    <span className="nav__chevron">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </a>
                </li>

                {/* 3. Gamification */}
                <li>
                  <a
                    className={`nav__list--link ${currentPage === 'gamification' ? 'is-active' : ''}`}
                    href="#gamification"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(null, 'gamification');
                    }}
                  >
                    <div className="nav__link--pw">
                      <p className="nav__link--p nav__link--prel">Gamification</p>
                      <p className="nav__link--p nav__link--pabs">Gamification</p>
                    </div>
                  </a>
                </li>

                {/* 4. ROI Calculator */}
                <li>
                  <a
                    className={`nav__list--link ${currentPage === 'roi-calculator' ? 'is-active' : ''}`}
                    href="#roi-calculator"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(null, 'roi-calculator');
                    }}
                  >
                    <div className="nav__link--pw">
                      <p className="nav__link--p nav__link--prel">ROI Calculator</p>
                      <p className="nav__link--p nav__link--pabs">ROI Calculator</p>
                    </div>
                  </a>
                </li>

                {/* 5. About */}
                <li
                  onMouseEnter={() => handleMouseEnter('about')}
                  onMouseLeave={handleMouseLeave}
                >
                  <a
                    className={`nav__list--link ${activeDropdown === 'about' || currentPage === 'about-us' || currentPage === 'careers' ? 'is-active' : ''}`}
                    nav-link="about"
                    href="#about-us"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveDropdown(activeDropdown === 'about' ? null : 'about');
                    }}
                  >
                    <div className="nav__link--pw">
                      <p className="nav__link--p nav__link--prel">About</p>
                      <p className="nav__link--p nav__link--pabs">About</p>
                    </div>
                    <span className="nav__chevron">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </a>
                </li>

                {/* 6. Resources */}
                <li
                  onMouseEnter={() => handleMouseEnter('resources')}
                  onMouseLeave={handleMouseLeave}
                >
                  <a
                    className={`nav__list--link ${
                      activeDropdown === 'resources' ||
                      [
                        'thriving-communities',
                        'podcasts',
                        'insights',
                        'ambassadors',
                        'blog',
                        'event',
                        'faqs',
                      ].some((r) => currentPage === r || currentPage?.startsWith(`${r}/`))
                        ? 'is-active'
                        : ''
                    }`}
                    nav-link="resources"
                    href="#resources"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveDropdown(activeDropdown === 'resources' ? null : 'resources');
                    }}
                  >
                    <div className="nav__link--pw">
                      <p className="nav__link--p nav__link--prel">Resources</p>
                      <p className="nav__link--p nav__link--pabs">Resources</p>
                    </div>
                    <span className="nav__chevron">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </a>
                </li>

                {/* 7. Pricing */}
                <li>
                  <a
                    className={`nav__list--link ${currentPage === 'pricing' ? 'is-active' : ''}`}
                    href="#pricing"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(null, 'pricing');
                    }}
                  >
                    <div className="nav__link--pw">
                      <p className="nav__link--p nav__link--prel">Pricing</p>
                      <p className="nav__link--p nav__link--pabs">Pricing</p>
                    </div>
                  </a>
                </li>

                {/* 8. Contact Us */}
                <li>
                  <a
                    className={`nav__list--link ${currentPage === 'contact-us' ? 'is-active' : ''}`}
                    href="#contact-us"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(null, 'contact-us');
                    }}
                  >
                    <div className="nav__link--pw">
                      <p className="nav__link--p nav__link--prel">Contact Us</p>
                      <p className="nav__link--p nav__link--pabs">Contact Us</p>
                    </div>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right CTAs & Mobile Toggle Button */}
          <div className="nav__layout--end">
            <a
              className="btn thrico-btns"
              href="https://accounts.thrico.com/sign-up"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start Free Trial
            </a>

            <div
              data-c="nav-menu-toggle"
              className="nav__menu--toggle"
              role="button"
              aria-label="Open menu"
              tabIndex={0}
              onClick={openMobileMenu}
            >
              <svg width="38" height="34" viewBox="0 0 38 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <mask id="path-1-inside-1_2787_12753_react" fill="white">
                  <path d="M0 6C0 2.68629 2.68629 0 6 0H32C35.3137 0 38 2.68629 38 6V28C38 31.3137 35.3137 34 32 34H6C2.68629 34 0 31.3137 0 28V6Z" />
                </mask>
                <path
                  d="M6 0V1H32V0V-1H6V0ZM38 6H37V28H38H39V6H38ZM32 34V33H6V34V35H32V34ZM0 28H1V6H0H-1V28H0ZM6 34V33C3.23858 33 1 30.7614 1 28H0H-1C-1 31.866 2.13401 35 6 35V34ZM38 28H37C37 30.7614 34.7614 33 32 33V34V35C35.866 35 39 31.866 39 28H38ZM32 0V1C34.7614 1 37 3.23858 37 6H38H39C39 2.13401 35.866 -1 32 -1V0ZM6 0V-1C2.13401 -1 -1 2.13401 -1 6H0H1C1 3.23858 3.23858 1 6 1V0Z"
                  fill="#0866FF"
                  mask="url(#path-1-inside-1_2787_12753_react)"
                />
                <rect x="9" y="9" width="20" height="2" rx="1" fill="#0866FF" />
                <rect x="14" y="16" width="15" height="2" rx="1" fill="#0866FF" />
                <rect x="9" y="23" width="20" height="2" rx="1" fill="#0866FF" />
              </svg>
            </div>
          </div>
        </nav>

        {/* ============================================== */}
        {/* MEGA DROPDOWNS                                 */}
        {/* ============================================== */}
        <div
          className={`nav__dropdown--main ${activeDropdown ? 'is-active' : ''}`}
          onMouseEnter={() => {
            if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
          }}
          onMouseLeave={handleMouseLeave}
        >
          <div className="dropdown-container">
            {/* 1. BUILT FOR SECTION */}
            <section
              nav-section="built-for"
              className={`nav__section--main ${activeDropdown === 'built-for' ? 'is-active' : ''}`}
            >
              <div className="clay-layout-grid">
                <div className="clay-compact-grid-3">
                  <div className="clay-col-block">
                    <a href="#diverse-ecosystems" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick('diverse-ecosystems'); }}>
                      <h5>D2C Brands</h5>
                      <p>Turn bold ideas into market momentum</p>
                    </a>
                  </div>

                  <div className="clay-col-block">
                    <a href="#diverse-ecosystems" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick('diverse-ecosystems'); }}>
                      <h5>Enterprise</h5>
                      <p>Orchestrate teams, talent, and business impact</p>
                    </a>
                  </div>

                  <div className="clay-col-block">
                    <a href="#diverse-ecosystems" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick('diverse-ecosystems'); }}>
                      <h5>Associations</h5>
                      <p>Mobilise members around shared purpose</p>
                    </a>
                  </div>

                  <div className="clay-col-block">
                    <a href="#diverse-ecosystems" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick('diverse-ecosystems'); }}>
                      <h5>Academia</h5>
                      <p>Bridge knowledge with meaningful opportunities</p>
                    </a>
                  </div>

                  <div className="clay-col-block">
                    <a href="#diverse-ecosystems" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick('diverse-ecosystems'); }}>
                      <h5>Creators</h5>
                      <p>Transform influence into lasting connections</p>
                    </a>
                  </div>

                  <div className="clay-col-block">
                    <a href="#diverse-ecosystems" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick('diverse-ecosystems'); }}>
                      <h5>Community Builders</h5>
                      <p>Build stronger communities together.</p>
                    </a>
                  </div>
                </div>

                {/* Right Featured Overlay Card */}
                <div className="clay-feature-banner">
                  <div className="feature-content">
                    <span className="feature-tag">OUTCOMES</span>
                    <h4 className="feature-title">Build Thriving Communities</h4>
                    <a href="#diverse-ecosystems" className="feature-link" onClick={(e) => { e.preventDefault(); handleNavClick('diverse-ecosystems'); }}>
                      Calculate ROI &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. SOLUTIONS SECTION */}
            <section
              nav-section="solutions"
              className={`nav__section--main ${activeDropdown === 'solutions' ? 'is-active' : ''}`}
            >
              <div className="clay-layout-grid">
                <div className="clay-solutions-grid">
                  {/* CONTEXT */}
                  <div className="clay-col-block">
                    <div className="clay-tiny-header">CONTEXT</div>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Sign Up</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Brand Social Universe</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Brand Level Points</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Brand Level Rewards</a>
                  </div>

                  {/* CONTENT */}
                  <div className="clay-col-block">
                    <div className="clay-tiny-header">CONTENT</div>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Discover</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Feed</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Post</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Stories</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Moments</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Media Gallery</a>
                  </div>

                  {/* CONVERSATIONS */}
                  <div className="clay-col-block">
                    <div className="clay-tiny-header">CONVERSATIONS</div>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Chat</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Forums</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Polls</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Surveys</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Nearby</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Celebrations</a>
                  </div>

                  {/* COLLABORATIONS */}
                  <div className="clay-col-block">
                    <div className="clay-tiny-header">COLLABORATIONS</div>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Opportunities</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Jobs</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Mentorships</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Partners</a>
                  </div>

                  {/* CARE CONSOLE */}
                  <div className="clay-col-block grid-cell-care-console">
                    <div className="clay-tiny-header">CARE CONSOLE</div>
                    <a href="#unified-platform" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}>Dashboards</a>
                    <a href="#unified-platform" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}>Community Engine</a>
                    <a href="#unified-platform" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}>Content Engine</a>
                    <a href="#unified-platform" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}>Gamification Engine</a>
                    <a href="#unified-platform" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}>Modules</a>
                    <a href="#unified-platform" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}>Customisation</a>
                    <a href="#unified-platform" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}>Roles</a>
                    <a href="#unified-platform" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}>Email Hub</a>
                    <a href="#unified-platform" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}>Integration</a>
                    <a href="#unified-platform" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}>Billing</a>
                  </div>

                  {/* COMMERCE */}
                  <div className="clay-col-block">
                    <div className="clay-tiny-header">COMMERCE</div>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Offers</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Listings</a>
                    <a href="#community-culture" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}>Shop</a>
                  </div>

                  {/* COINS */}
                  <div className="clay-col-block">
                    <div className="clay-tiny-header">COINS</div>
                    <a href="#community-flywheel" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-flywheel'); }}>Leaderboard</a>
                    <a href="#community-flywheel" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-flywheel'); }}>Activities</a>
                    <a href="#community-flywheel" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-flywheel'); }}>Games</a>
                    <a href="#community-flywheel" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-flywheel'); }}>Points</a>
                    <a href="#community-flywheel" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-flywheel'); }}>Coins</a>
                    <a href="#community-flywheel" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-flywheel'); }}>Rewards</a>
                  </div>

                  {/* CONFIDENTIALITY */}
                  <div className="clay-col-block">
                    <div className="clay-tiny-header">CONFIDENTIALITY</div>
                    <a href="#security-scale" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('security-scale'); }}>Settings</a>
                    <a href="#security-scale" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('security-scale'); }}>Privacy</a>
                    <a href="#security-scale" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('security-scale'); }}>Trust Center</a>
                  </div>

                  {/* COMMUNITIES */}
                  <div className="clay-col-block">
                    <div className="clay-tiny-header">COMMUNITIES</div>
                    <a href="#branded-community" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('branded-community'); }}>Connections</a>
                    <a href="#branded-community" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('branded-community'); }}>Matches</a>
                    <a href="#branded-community" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('branded-community'); }}>Nearby</a>
                    <a href="#branded-community" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('branded-community'); }}>Communities</a>
                    <a href="#branded-community" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('branded-community'); }}>Events</a>
                    <a href="#branded-community" className="clay-plain-link" onClick={(e) => { e.preventDefault(); handleNavClick('branded-community'); }}>Refer &amp; Earn</a>
                  </div>
                </div>

                {/* Right Featured Overlay Card */}
                <div className="clay-feature-banner solution-bg">
                  <div className="feature-content">
                    <span className="feature-tag">COMMUNITY FLYWHEEL</span>
                    <h4 className="feature-title">Building momentum through every interaction that compounds</h4>
                    <a href="#community-flywheel" className="feature-link" onClick={(e) => { e.preventDefault(); handleNavClick('community-flywheel'); }}>
                      Explore Solutions &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. RESOURCES SECTION */}
            <section
              nav-section="resources"
              className={`nav__section--main ${activeDropdown === 'resources' ? 'is-active' : ''}`}
            >
              <div className="clay-layout-grid">
                <div className="clay-compact-grid-3">
                  <div className="clay-col-block">
                    <a href="#thriving-communities" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'thriving-communities'); }}>
                      <h5>Thriving Communities</h5>
                      <p>Discover thriving communities powered by Thrico</p>
                    </a>
                  </div>

                  <div className="clay-col-block">
                    <a href="#podcasts" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'podcasts'); }}>
                      <h5>Podcasts</h5>
                      <p>Ideas, stories and lessons from community builders</p>
                    </a>
                  </div>

                  <div className="clay-col-block">
                    <a href="#insights" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'insights'); }}>
                      <h5>Insights</h5>
                      <p>Explore stories, insights, and ideas through videos</p>
                    </a>
                  </div>

                  <div className="clay-col-block">
                    <a href="#ambassadors" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'ambassadors'); }}>
                      <h5>Ambassadors</h5>
                      <p>Lead, connect, and grow as a Campus Ambassador</p>
                    </a>
                  </div>

                  <div className="clay-col-block">
                    <a href="#blog" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'blog'); }}>
                      <h5>Blog</h5>
                      <p>Explore perspectives, insights, and trends</p>
                    </a>
                  </div>

                  <div className="clay-col-block">
                    <a href="#event" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'event'); }}>
                      <h5>Events</h5>
                      <p>Discover and join community events.</p>
                    </a>
                  </div>

                  <div className="clay-col-block">
                    <a href="#faqs" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'faqs'); }}>
                      <h5>FAQs</h5>
                      <p>Find answers to your important questions</p>
                    </a>
                  </div>
                </div>

                {/* Right Featured Overlay Card */}
                <div className="clay-feature-banner resources-bg">
                  <div className="feature-content">
                    <span className="feature-tag">COMMUNITY INSIGHTS</span>
                    <h4 className="feature-title">Fresh perspectives, conversations and resources</h4>
                    <a href="#insights" className="feature-link" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'insights'); }}>
                      Explore Insights &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* 4. ABOUT SECTION */}
            <section
              nav-section="about"
              className={`nav__section--main ${activeDropdown === 'about' ? 'is-active' : ''}`}
            >
              <div className="clay-layout-grid">
                <div className="clay-compact-grid-3">
                  <div className="clay-col-block">
                    <a href="#about-us" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'about-us'); }}>
                      <h5>Team</h5>
                      <p>The thinkers, builders &amp; creators behind Thrico</p>
                    </a>
                  </div>

                  <div className="clay-col-block">
                    <a href="#careers" className="clay-card-link" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'careers'); }}>
                      <h5>Careers</h5>
                      <p>Join our team &amp; help shape the future of communities</p>
                    </a>
                  </div>
                </div>

                {/* Right Featured Overlay Card */}
                <div className="clay-feature-banner about-bg">
                  <div className="feature-content">
                    <span className="feature-tag">JOIN OUR MISSION</span>
                    <h4 className="feature-title">We are building the future of thriving communities</h4>
                    <a href="#careers" className="feature-link" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'careers'); }}>
                      View Careers &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* ============================================== */}
        {/* MOBILE DRILL-DOWN MENU                         */}
        {/* ============================================== */}
        <div className={`nav__mobile-overlay ${mobileMenuOpen ? 'is-open' : ''}`}>
          <div className="mobile-menu-header">
            {activeMobilePanel === 'main' ? (
              <div className="mobile-header-left mobile-header-logo">
                <img src="https://thrico.com/wp-content/uploads/2026/09/Header-logos.svg" alt="Thrico Logo" />
              </div>
            ) : (
              <div className="mobile-header-left mobile-header-back" onClick={navigateBack} style={{ display: 'flex' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
                Back
              </div>
            )}

            <div className="mobile-header-right">
              <button className="mobile-btn-close" onClick={closeMobileMenu} aria-label="Close menu">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>

          <div className="mobile-slider-container">
            {/* Main Panel */}
            <div className={`mobile-panel mobile-panel-main ${activeMobilePanel === 'main' ? 'is-active' : 'is-hidden'}`}>
              <ul className="mobile-nav-list">
                <li className="mobile-nav-item" onClick={() => navigateToPanel('built-for')}>
                  <span>Built For</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </li>
                <li className="mobile-nav-item" onClick={() => navigateToPanel('solutions')}>
                  <span>Solutions</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </li>
                <li className="mobile-nav-item" onClick={() => handleNavClick(null, 'gamification')}>
                  <span>Gamification</span>
                </li>
                <li className="mobile-nav-item" onClick={() => handleNavClick(null, 'roi-calculator')}>
                  <span>ROI Calculator</span>
                </li>
                <li className="mobile-nav-item" onClick={() => navigateToPanel('about')}>
                  <span>About</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </li>
                <li className="mobile-nav-item" onClick={() => navigateToPanel('resources')}>
                  <span>Resources</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </li>
                <li className="mobile-nav-item" onClick={() => handleNavClick(null, 'pricing')}>
                  <span>Pricing</span>
                </li>
                <li className="mobile-nav-item" onClick={() => handleNavClick(null, 'contact-us')}>
                  <span>Contact Us</span>
                </li>
              </ul>
            </div>

            {/* Built For Panel */}
            <div className={`mobile-panel mobile-panel-sub ${activeMobilePanel === 'built-for' ? 'is-active' : ''}`} id="panel-built-for">
              <p className="mobile-group-header">Segments</p>
              <a className="mobile-sub-link" href="#diverse-ecosystems" onClick={(e) => { e.preventDefault(); handleNavClick('diverse-ecosystems'); }}>
                <span className="mobile-sub-text">D2C Brands</span>
              </a>
              <a className="mobile-sub-link" href="#diverse-ecosystems" onClick={(e) => { e.preventDefault(); handleNavClick('diverse-ecosystems'); }}>
                <span className="mobile-sub-text">Enterprise</span>
              </a>
              <a className="mobile-sub-link" href="#diverse-ecosystems" onClick={(e) => { e.preventDefault(); handleNavClick('diverse-ecosystems'); }}>
                <span className="mobile-sub-text">Associations</span>
              </a>
              <a className="mobile-sub-link" href="#diverse-ecosystems" onClick={(e) => { e.preventDefault(); handleNavClick('diverse-ecosystems'); }}>
                <span className="mobile-sub-text">Academia</span>
              </a>
              <a className="mobile-sub-link" href="#diverse-ecosystems" onClick={(e) => { e.preventDefault(); handleNavClick('diverse-ecosystems'); }}>
                <span className="mobile-sub-text">Creators</span>
              </a>
              <a className="mobile-sub-link" href="#diverse-ecosystems" onClick={(e) => { e.preventDefault(); handleNavClick('diverse-ecosystems'); }}>
                <span className="mobile-sub-text">Community Builders</span>
              </a>
            </div>

            {/* Solutions Panel */}
            <div className={`mobile-panel mobile-panel-sub ${activeMobilePanel === 'solutions' ? 'is-active' : ''}`} id="panel-solutions">
              <p className="mobile-group-header">CONTEXT</p>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Sign Up</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Brand Social Universe</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Brand Level Points</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Brand Level Rewards</span></a>

              <p className="mobile-group-header">CONTENT</p>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Discover</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Feed</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Post</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Stories</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Moments</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Media Gallery</span></a>

              <p className="mobile-group-header">CONVERSATIONS</p>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Chat</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Forums</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Polls</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Surveys</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Nearby</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Celebrations</span></a>

              <p className="mobile-group-header">COLLABORATIONS</p>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Opportunities</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Jobs</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Mentorships</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Partners</span></a>

              <p className="mobile-group-header">CARE CONSOLE</p>
              <a className="mobile-sub-link" href="#unified-platform" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}><span className="mobile-sub-text">Dashboards</span></a>
              <a className="mobile-sub-link" href="#unified-platform" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}><span className="mobile-sub-text">Community Engine</span></a>
              <a className="mobile-sub-link" href="#unified-platform" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}><span className="mobile-sub-text">Content Engine</span></a>
              <a className="mobile-sub-link" href="#unified-platform" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}><span className="mobile-sub-text">Gamification Engine</span></a>
              <a className="mobile-sub-link" href="#unified-platform" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}><span className="mobile-sub-text">Modules</span></a>
              <a className="mobile-sub-link" href="#unified-platform" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}><span className="mobile-sub-text">Customisation</span></a>
              <a className="mobile-sub-link" href="#unified-platform" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}><span className="mobile-sub-text">Roles</span></a>
              <a className="mobile-sub-link" href="#unified-platform" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}><span className="mobile-sub-text">Email Hub</span></a>
              <a className="mobile-sub-link" href="#unified-platform" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}><span className="mobile-sub-text">Integration</span></a>
              <a className="mobile-sub-link" href="#unified-platform" onClick={(e) => { e.preventDefault(); handleNavClick('unified-platform'); }}><span className="mobile-sub-text">Billing</span></a>

              <p className="mobile-group-header">COMMERCE</p>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Offers</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Listings</span></a>
              <a className="mobile-sub-link" href="#community-culture" onClick={(e) => { e.preventDefault(); handleNavClick('community-culture'); }}><span className="mobile-sub-text">Shop</span></a>

              <p className="mobile-group-header">COINS</p>
              <a className="mobile-sub-link" href="#community-flywheel" onClick={(e) => { e.preventDefault(); handleNavClick('community-flywheel'); }}><span className="mobile-sub-text">Leaderboard</span></a>
              <a className="mobile-sub-link" href="#community-flywheel" onClick={(e) => { e.preventDefault(); handleNavClick('community-flywheel'); }}><span className="mobile-sub-text">Activities</span></a>
              <a className="mobile-sub-link" href="#community-flywheel" onClick={(e) => { e.preventDefault(); handleNavClick('community-flywheel'); }}><span className="mobile-sub-text">Games</span></a>
              <a className="mobile-sub-link" href="#community-flywheel" onClick={(e) => { e.preventDefault(); handleNavClick('community-flywheel'); }}><span className="mobile-sub-text">Points</span></a>
              <a className="mobile-sub-link" href="#community-flywheel" onClick={(e) => { e.preventDefault(); handleNavClick('community-flywheel'); }}><span className="mobile-sub-text">Coins</span></a>
              <a className="mobile-sub-link" href="#community-flywheel" onClick={(e) => { e.preventDefault(); handleNavClick('community-flywheel'); }}><span className="mobile-sub-text">Rewards</span></a>

              <p className="mobile-group-header">CONFIDENTIALITY</p>
              <a className="mobile-sub-link" href="#security-scale" onClick={(e) => { e.preventDefault(); handleNavClick('security-scale'); }}><span className="mobile-sub-text">Settings</span></a>
              <a className="mobile-sub-link" href="#security-scale" onClick={(e) => { e.preventDefault(); handleNavClick('security-scale'); }}><span className="mobile-sub-text">Privacy</span></a>
              <a className="mobile-sub-link" href="#security-scale" onClick={(e) => { e.preventDefault(); handleNavClick('security-scale'); }}><span className="mobile-sub-text">Trust Center</span></a>

              <p className="mobile-group-header">COMMUNITIES</p>
              <a className="mobile-sub-link" href="#branded-community" onClick={(e) => { e.preventDefault(); handleNavClick('branded-community'); }}><span className="mobile-sub-text">Connections</span></a>
              <a className="mobile-sub-link" href="#branded-community" onClick={(e) => { e.preventDefault(); handleNavClick('branded-community'); }}><span className="mobile-sub-text">Matches</span></a>
              <a className="mobile-sub-link" href="#branded-community" onClick={(e) => { e.preventDefault(); handleNavClick('branded-community'); }}><span className="mobile-sub-text">Nearby Communities</span></a>
              <a className="mobile-sub-link" href="#branded-community" onClick={(e) => { e.preventDefault(); handleNavClick('branded-community'); }}><span className="mobile-sub-text">Events</span></a>
              <a className="mobile-sub-link" href="#branded-community" onClick={(e) => { e.preventDefault(); handleNavClick('branded-community'); }}><span className="mobile-sub-text">Invite &amp; Refer</span></a>
            </div>

            {/* Resources Panel */}
            <div className={`mobile-panel mobile-panel-sub ${activeMobilePanel === 'resources' ? 'is-active' : ''}`} id="panel-resources">
              <p className="mobile-group-header">KNOWLEDGE BASE</p>
              <a className="mobile-sub-link" href="#thriving-communities" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'thriving-communities'); }}><span className="mobile-sub-text">Thriving Communities</span></a>
              <a className="mobile-sub-link" href="#podcasts" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'podcasts'); }}><span className="mobile-sub-text">Podcasts</span></a>
              <a className="mobile-sub-link" href="#insights" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'insights'); }}><span className="mobile-sub-text">Insights</span></a>
              <a className="mobile-sub-link" href="#ambassadors" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'ambassadors'); }}><span className="mobile-sub-text">Ambassadors</span></a>
              <a className="mobile-sub-link" href="#blog" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'blog'); }}><span className="mobile-sub-text">Blog</span></a>
              <a className="mobile-sub-link" href="#event" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'event'); }}><span className="mobile-sub-text">Events</span></a>
              <a className="mobile-sub-link" href="#faqs" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'faqs'); }}><span className="mobile-sub-text">FAQs</span></a>
            </div>

            {/* About Panel */}
            <div className={`mobile-panel mobile-panel-sub ${activeMobilePanel === 'about' ? 'is-active' : ''}`} id="panel-about">
              <p className="mobile-group-header">ABOUT THRICO</p>
              <a className="mobile-sub-link" href="#about-us" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'about-us'); }}><span className="mobile-sub-text">Team</span></a>
              <a className="mobile-sub-link" href="#careers" onClick={(e) => { e.preventDefault(); handleNavClick(null, 'careers'); }}><span className="mobile-sub-text">Careers</span></a>
            </div>
          </div>

          <div className="mobile-sticky-footer">
            <a
              href="https://accounts.thrico.com/sign-up"
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-btn-primary-full"
            >
              Start Free Trial
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
