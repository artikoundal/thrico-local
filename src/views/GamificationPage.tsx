'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  Award,
  BadgeCheck,
  BarChart3,
  Calendar,
  Camera,
  CheckCircle,
  ChevronDown,
  ClipboardCheck,
  Coins,
  Compass,
  Flag,
  Flame,
  Gamepad2,
  Gem,
  Gift,
  GitMerge,
  Handshake,
  Heart,
  Image as ImageIcon,
  Infinity as InfinityIcon,
  Leaf,
  Lightbulb,
  Link as LinkIcon,
  Medal,
  Megaphone,
  MessageCircle,
  MessageSquare,
  MessagesSquare,
  Repeat,
  Rocket,
  RotateCcw,
  Share,
  Share2,
  ShoppingCart,
  Sparkles,
  SquarePen,
  Star,
  Target,
  Ticket,
  TrendingUp,
  Trophy,
  Users,
  UsersRound,
  Zap,
} from 'lucide-react';
import {
  ACROSS_GRID_TILES,
  ASSOC_GAMIFICATION_CARDS,
  CENTER_HUB_NODES,
  FLYWHEEL_INNER_NODES,
  FLYWHEEL_OUTER_NODES,
  GAMIFICATION_FAQS,
  GAMIFICATION_SLIDES,
} from '../data/gamificationData';
import '../styles/gamification-page.css';

gsap.registerPlugin(ScrollTrigger);

const LUCIDE_ICON_MAP = {
  activity: Activity,
  award: Award,
  'badge-check': BadgeCheck,
  'bar-chart-3': BarChart3,
  calendar: Calendar,
  camera: Camera,
  'check-circle': CheckCircle,
  'clipboard-check': ClipboardCheck,
  coins: Coins,
  compass: Compass,
  flag: Flag,
  flame: Flame,
  'gamepad-2': Gamepad2,
  gem: Gem,
  gift: Gift,
  'git-merge': GitMerge,
  handshake: Handshake,
  heart: Heart,
  image: ImageIcon,
  infinity: InfinityIcon,
  leaf: Leaf,
  lightbulb: Lightbulb,
  link: LinkIcon,
  medal: Medal,
  megaphone: Megaphone,
  'message-circle': MessageCircle,
  'message-square': MessageSquare,
  'messages-square': MessagesSquare,
  repeat: Repeat,
  rocket: Rocket,
  'rotate-ccw': RotateCcw,
  share: Share,
  'share-2': Share2,
  'shopping-cart': ShoppingCart,
  sparkles: Sparkles,
  'square-pen': SquarePen,
  star: Star,
  target: Target,
  ticket: Ticket,
  'trending-up': TrendingUp,
  trophy: Trophy,
  users: Users,
  'users-round': UsersRound,
  zap: Zap,
};

function renderLucideIcon(name) {
  const IconComponent = LUCIDE_ICON_MAP[name];
  if (!IconComponent) return null;
  return <IconComponent aria-hidden="true" />;
}

export default function GamificationPage() {
  const pinnedRef = useRef(null);
  const heroHeaderRef = useRef(null);
  const phoneWrapperRef = useRef(null);
  const screenTrackRef = useRef(null);
  const assocSectionRef = useRef(null);

  const [flywheelPaused, setFlywheelPaused] = useState(false);
  const [activeFaqIndex, setActiveFaqIndex] = useState(null);

  useEffect(() => {
    const pinnedEl = pinnedRef.current;
    const heroEl = heroHeaderRef.current;
    const phoneEl = phoneWrapperRef.current;
    const trackEl = screenTrackRef.current;

    if (!pinnedEl || !heroEl || !phoneEl || !trackEl) return undefined;

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const mm = gsap.matchMedia();

    mm.add('(min-width: 769px)', () => {
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: pinnedEl,
          start: 'top top',
          end: '+=280%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      masterTl.to(
        heroEl,
        {
          y: -260,
          opacity: 0,
          ease: 'power1.out',
          duration: 1,
        },
        0
      );

      masterTl.to(
        phoneEl,
        {
          y: -190,
          scale: 1.06,
          ease: 'power1.out',
          duration: 1,
        },
        0
      );

      masterTl.to(
        trackEl,
        {
          yPercent: -80,
          ease: 'none',
          duration: 4,
        },
        0.8
      );
    });

    mm.add('(max-width: 768px)', () => {
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: pinnedEl,
          start: 'top top',
          end: '+=220%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      masterTl.to(
        heroEl,
        {
          y: -240,
          opacity: 0,
          ease: 'power1.out',
          duration: 1,
        },
        0
      );

      masterTl.to(
        phoneEl,
        {
          y: () => {
            const availTop = 76;
            const availH = pinnedEl.clientHeight - availTop;
            const targetTop = availTop + Math.max(8, (availH - phoneEl.offsetHeight) / 2);
            return Math.min(-80, Math.round(targetTop - phoneEl.offsetTop));
          },
          scale: 1,
          ease: 'power1.out',
          duration: 1,
        },
        0
      );

      masterTl.to(
        trackEl,
        {
          yPercent: -80,
          ease: 'none',
          duration: 4,
        },
        0.8
      );
    });

    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshId);
      mm.revert();
    };
  }, []);

  useEffect(() => {
    const section = assocSectionRef.current;
    if (!section) return undefined;

    const cards = Array.from(section.querySelectorAll('.assoc-card')) as HTMLElement[];
    const isDesktop = () => window.innerWidth > 768;

    const updateAssocAnimationState = () => {
      const desktop = isDesktop();
      cards.forEach((card) => {
        const svg = card.querySelector('svg');
        if (!svg) return;
        try {
          if (!desktop || card.matches(':hover')) {
            svg.unpauseAnimations?.();
          } else {
            svg.pauseAnimations?.();
          }
        } catch {
          // Ignore browsers without SMIL animation controls
        }
      });
    };

    const cleanups = cards.map((card) => {
      const svg = card.querySelector('svg');
      if (!svg) return null;

      const onEnter = () => {
        if (isDesktop()) {
          try {
            svg.unpauseAnimations?.();
          } catch {
            // Ignore browsers without SMIL animation controls
          }
        }
      };

      const onLeave = () => {
        if (isDesktop()) {
          try {
            svg.pauseAnimations?.();
          } catch {
            // Ignore browsers without SMIL animation controls
          }
        }
      };

      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mouseleave', onLeave);

      return () => {
        card.removeEventListener('mouseenter', onEnter);
        card.removeEventListener('mouseleave', onLeave);
      };
    });

    updateAssocAnimationState();
    window.addEventListener('resize', updateAssocAnimationState);

    return () => {
      window.removeEventListener('resize', updateAssocAnimationState);
      cleanups.forEach((fn) => fn?.());
    };
  }, []);

  const handleFaqToggle = (index) => {
    setActiveFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="gamification-page-root">
      {/* GSAP PINNED SCROLL SECTION */}
      <section className="pinned-scroll-section" id="pinnedSection" ref={pinnedRef}>
        <div className="ambient-glow-left" />
        <div className="ambient-glow-right" />

        <div className="solution-hero-content hero-content-wrapper" id="heroHeader" ref={heroHeaderRef}>
          <h1 className="hero-title">Reward Every Meaningful Engagement</h1>
          <p className="hero-subtitle pt-3">
            Points, coins, badges, ranks, rewards — six layers that compose into a working loyalty economy your
            community runs on. Configure it like a CMS. Watch members compound.
          </p>

          <div className="d-flex flex-column flex-md-row justify-content-center align-items-center gap-3 mt-4">
            <a
              className="thrico-btns"
              href="https://accounts.thrico.com/sign-up"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start Free Trial
            </a>
            <a
              href="https://thrico.com/book-a-demo/"
              target="_blank"
              rel="noopener noreferrer"
              className="white-btn"
            >
              Book A Demo
            </a>
          </div>
        </div>

        <div className="stage-wrapper">
          <div className="phone-mockup-wrapper" id="phoneWrapper" ref={phoneWrapperRef}>
            <div className="phone-shell">
              <div className="dynamic-island">
                <div className="camera-lens" />
                <div className="sensor-dot" />
              </div>

              <div className="phone-screen-frame">
                <div className="phone-screen-track" id="screenTrack" ref={screenTrackRef}>
                  {GAMIFICATION_SLIDES.map((slide) => (
                    <div className="screen-slide" key={slide.alt}>
                      <img
                        src={slide.src}
                        className="slide-dashboard-img"
                        alt={slide.alt}
                        loading="eager"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GAMIFICATION ENGINE & 6 ANIMATED SVG CARDS */}
      <section
        className="ai-feature-wrapper security-scale"
        id="gamification-engine"
        style={{ '--home-brain-bleed': 0.768 }}
      >
        <div className="ai-feature-panel">
          <div className="ai-feature-hero-band">
            <div className="enterprise-heading-box">
              <h2 className="enterprise-white-title">Gamification Engine</h2>
              <p className="enterprise-description-text text-white">
                Brands can gamify engagement. People can earn redeemable points to engaging
              </p>
            </div>
            <svg
              className="ai-feature-hero-band-glow"
              width="1070"
              height="564"
              viewBox="0 0 1070 564"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <g filter="url(#filter0_f_gam_232_2435)">
                <g clipPath="url(#paint0_angular_gam_232_2435_clip_path)">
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
                  id="filter0_f_gam_232_2435"
                  x="0.000198364"
                  y="-4.57764e-05"
                  width="1069.4"
                  height="563.152"
                  filterUnits="userSpaceOnUse"
                  colorInterpolationFilters="sRGB"
                >
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                  <feGaussianBlur stdDeviation="78.1" result="effect1_foregroundBlur_gam_232_2435" />
                </filter>
                <clipPath id="paint0_angular_gam_232_2435_clip_path">
                  <rect
                    width="248.61"
                    height="757.005"
                    transform="matrix(1.19249e-08 -1 0.999996 0.00282895 156.2 404.81)"
                  />
                </clipPath>
              </defs>
            </svg>
          </div>

          <div className="security-container bottom-space">
            <section className="assoc-gami-section" ref={assocSectionRef}>
              <div className="assoc-bg-ambient" />

              <div className="assoc-container-box">
                <div className="assoc-top-row">
                  {ASSOC_GAMIFICATION_CARDS.slice(0, 3).map((card) => (
                    <div className={card.className} key={card.id}>
                      <div className="assoc-card-glow" />
                      <div className="assoc-card-header">
                        <h2 className="assoc-title">{card.title}</h2>
                        <p className="assoc-subtitle">{card.subtitle}</p>
                      </div>
                      <div
                        className="assoc-stage-wrap"
                        dangerouslySetInnerHTML={{ __html: card.svgHtml }}
                      />
                    </div>
                  ))}
                </div>

                <div className="assoc-bottom-row">
                  {ASSOC_GAMIFICATION_CARDS.slice(3, 6).map((card) => (
                    <div className={card.className} key={card.id}>
                      <div className="assoc-card-glow" />
                      <div className="assoc-card-header">
                        <h2 className="assoc-title">{card.title}</h2>
                        <p className="assoc-subtitle">{card.subtitle}</p>
                      </div>
                      <div
                        className="assoc-stage-wrap"
                        dangerouslySetInnerHTML={{ __html: card.svgHtml }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* GAMIFIED COMMUNITY FLYWHEEL */}
      <main className="flywheel-app bottom-space top-space">
        <div className="enterprise-heading-box">
          <h2 className="enterprise-title-main">Gamified Community Flywheel</h2>
          <p className="enterprise-description-text">
            Moving from persuasion to participation through gamification and rewards
          </p>
        </div>

        <div className="gflywheel-canvas-container">
          <div
            className={`gflywheel-canvas about-secs${flywheelPaused ? ' paused' : ''}`}
            id="flywheelCanvas"
            onMouseEnter={() => setFlywheelPaused(true)}
            onMouseLeave={() => setFlywheelPaused(false)}
          >
          <div className="track-outer">
            <svg className="orbit-svg-layer" width="1060" height="940" viewBox="0 0 1060 940">
              <circle cx="530" cy="470" r="365" className="dashed-orbit-outer" />
            </svg>

            {FLYWHEEL_OUTER_NODES.map((node) => (
              <div
                className="orbit-node"
                key={node.title}
                style={{ '--angle': node.angle, '--radius': node.radius }}
              >
                <div className="upright-outer">
                  <div className="outer-avatar-card">
                    <div className={`avatar-badge-wrapper ${node.bgClass}`}>
                      <img src={node.img} className="avatar-img-circle" alt={node.alt} />
                      <div
                        className={`mini-floating-badge ${node.badgeClass}`}
                        dangerouslySetInnerHTML={{ __html: node.badgeSvg }}
                      />
                    </div>
                    <div className="avatar-label-block">
                      <span className="avatar-title">{node.title}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="track-inner">
            <svg className="orbit-svg-layer" width="1060" height="940" viewBox="0 0 1060 940">
              <circle cx="530" cy="470" r="220" className="dashed-orbit-inner" />
              <g
                stroke="#D1D5DB"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M-3-4 L3 0 L-3 4" transform="translate(530,250) rotate(0)" />
                <path d="M-3-4 L3 0 L-3 4" transform="translate(686,314) rotate(45)" />
                <path d="M-3-4 L3 0 L-3 4" transform="translate(750,470) rotate(90)" />
                <path d="M-3-4 L3 0 L-3 4" transform="translate(686,626) rotate(135)" />
                <path d="M-3-4 L3 0 L-3 4" transform="translate(530,690) rotate(180)" />
                <path d="M-3-4 L3 0 L-3 4" transform="translate(374,626) rotate(225)" />
                <path d="M-3-4 L3 0 L-3 4" transform="translate(310,470) rotate(270)" />
                <path d="M-3-4 L3 0 L-3 4" transform="translate(374,314) rotate(315)" />
              </g>
            </svg>

            {FLYWHEEL_INNER_NODES.map((node) => (
              <div
                className="orbit-node"
                key={node.label}
                style={{ '--angle': node.angle, '--radius': node.radius }}
              >
                <div className="upright-inner">
                  <div className="inner-pill-card">
                    <span
                      className="pill-icon"
                      dangerouslySetInnerHTML={{ __html: node.iconSvg }}
                    />
                    <span className="pill-label">{node.label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="center-core-wrapper">
            <div className="center-logo-disc">
              <img
                src="https://thrico.com/wp-content/uploads/2026/07/cropped-Thrico_App_Icon_Color-1.png"
                alt="Thrico Logo"
                width="100"
              />
            </div>
          </div>
          </div>
        </div>
      </main>

      {/* GAMIFICATION ACROSS THRICO SECTION */}
      <section className="across-thrico-section bottom-space" id="acrossThricoSection">
        <div className="enterprise-heading-box" id="gamified-community">
          <h2 className="enterprise-title-main">Gamified Community Infrastructure</h2>
          <p className="enterprise-description-text">
            Gamified community engine to scale thriving communities
          </p>
        </div>

        <div className="across-thrico-container">
          <div className="across-grid-wrapper">
            <div className="grid-matrix-board">
              {ACROSS_GRID_TILES.map((tile, idx) =>
                tile.hidden ? (
                  <div
                    className="grid-tile grid-tile--hidden"
                    key={`hidden-${idx}`}
                    style={{ visibility: 'hidden' }}
                    aria-hidden="true"
                  />
                ) : (
                  <div className="grid-tile" key={`${tile.icon}-${idx}`}>
                    <span className={`grid-tile-icon ${tile.color}`}>
                      {renderLucideIcon(tile.icon)}
                    </span>
                    <span className="grid-tile-label">
                      {tile.lines.map((line, lineIdx) => (
                        <React.Fragment key={lineIdx}>
                          {lineIdx > 0 && <br />}
                          {line}
                        </React.Fragment>
                      ))}
                    </span>
                  </div>
                )
              )}
            </div>

            <div className="center-hub-card">
              <div className="sunburst-hub">
                <svg className="hub-svg-connectors" viewBox="0 0 320 320" fill="none">
                  <line x1="160" y1="160" x2="160" y2="35" stroke="#fed7aa" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="160" y1="160" x2="250" y2="70" stroke="#e9d5ff" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="160" y1="160" x2="285" y2="160" stroke="#bbf7d0" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="160" y1="160" x2="250" y2="250" stroke="#bfdbfe" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="160" y1="160" x2="160" y2="285" stroke="#fed7aa" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="160" y1="160" x2="70" y2="250" stroke="#bfdbfe" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="160" y1="160" x2="35" y2="160" stroke="#e9d5ff" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="160" y1="160" x2="70" y2="70" stroke="#bfdbfe" strokeWidth="1.5" strokeDasharray="3 3" />
                </svg>

                <div className="hub-center-core">
                  <img
                    src="https://thrico.com/wp-content/uploads/2026/07/cropped-Thrico_App_Icon_Color-1.png"
                    alt="Thrico Logo"
                    className="hub-center-logo"
                  />
                </div>

                {CENTER_HUB_NODES.map((node) => (
                  <div className={node.nodeClass} key={node.nodeClass}>
                    <div
                      className="hub-node-inner"
                      style={{ background: node.bg, color: node.color }}
                    >
                      {renderLucideIcon(node.icon)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="center-hub-footer">
                <p
                  className="hub-footer-text"
                  style={{ fontWeight: 700, color: '#111827', fontSize: '18px', margin: 0 }}
                >
                  Engage. Earn. Redeem.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="solution-faq-section bottom-space">
        <div className="enterprise-heading-box">
          <h2 className="enterprise-title-main">Frequently Asked Questions</h2>
        </div>

        <div className="innerpage-faq-list">
          {GAMIFICATION_FAQS.map((faq, idx) => {
            const isActive = activeFaqIndex === idx;
            return (
              <div
                className={`innerpage-faq-item${isActive ? ' active' : ''}`}
                key={faq.question}
              >
                <button
                  type="button"
                  className="innerpage-faq-question"
                  aria-expanded={isActive}
                  onClick={() => handleFaqToggle(idx)}
                >
                  <h3>{faq.question}</h3>
                  <ChevronDown className="innerpage-faq-icon" size={24} aria-hidden="true" />
                </button>
                <div className="innerpage-faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

