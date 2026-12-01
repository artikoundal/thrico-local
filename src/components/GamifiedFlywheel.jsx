import React from 'react';
import {
  Heart,
  Award,
  Share2,
  ShoppingCart,
  Star,
  Leaf,
  Trophy,
  Compass,
  ShieldCheck,
  Coins,
  Monitor,
  UserCheck,
  LayoutGrid,
  MessageSquare,
  Handshake,
  Users,
  Store,
  TrendingUp,
  Sprout,
} from 'lucide-react';
import ThricoEmblem from './ThricoEmblem';

const outerOrbitNodes = [
  {
    label: 'ENGAGEMENT',
    angle: 0,
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060535/outer-Circle02.png',
    bgClass: 'bg-engagement',
    badgeClass: 'badge-engagement',
    Icon: Heart,
  },
  {
    label: 'CONTENT (UGC)',
    angle: 40,
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062308/outer-circle11.png',
    bgClass: 'bg-content',
    badgeClass: 'badge-content',
    Icon: Award,
  },
  {
    label: 'REFERRALS',
    angle: 80,
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062448/outer-13.png',
    bgClass: 'bg-referrals',
    badgeClass: 'badge-referrals',
    Icon: Share2,
  },
  {
    label: 'PURCHASE',
    angle: 120,
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060547/outer-Circle07.png',
    bgClass: 'bg-purchase',
    badgeClass: 'badge-purchase',
    Icon: ShoppingCart,
  },
  {
    label: 'LOYALTY',
    angle: 160,
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060549/outer-Circle08.png',
    bgClass: 'bg-loyalty',
    badgeClass: 'badge-loyalty',
    Icon: Star,
  },
  {
    label: 'RETENTION',
    angle: 200,
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062532/outer-Circle14.png',
    bgClass: 'bg-retention',
    badgeClass: 'badge-retention',
    Icon: Leaf,
  },
  {
    label: 'REWARDS',
    angle: 240,
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060550/outer-Circle09.png',
    bgClass: 'bg-rewards',
    badgeClass: 'badge-rewards',
    Icon: Trophy,
  },
  {
    label: 'PURPOSE',
    angle: 280,
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060544/outer-Circle05.png',
    bgClass: 'bg-purpose',
    badgeClass: 'badge-purpose',
    Icon: Compass,
  },
  {
    label: 'SAFE SPACE',
    angle: 320,
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062359/outer-Circle12.png',
    bgClass: 'bg-safespace',
    badgeClass: 'badge-safespace',
    Icon: ShieldCheck,
  },
];

const innerOrbitPills = [
  { label: 'COINS', angle: 0, Icon: Coins },
  { label: 'CONFIDENTIALITY', angle: 40, Icon: ShieldCheck },
  { label: 'CARE CONSOLE', angle: 80, Icon: Monitor },
  { label: 'CONTEXT', angle: 120, Icon: UserCheck },
  { label: 'CONTENT', angle: 160, Icon: LayoutGrid },
  { label: 'CONVERSATIONS', angle: 200, Icon: MessageSquare },
  { label: 'COLLABORATIONS', angle: 240, Icon: Handshake },
  { label: 'COMMUNITIES', angle: 280, Icon: Users },
  { label: 'COMMERCE', angle: 320, Icon: Store },
];

const flywheelPillars = [
  {
    title: 'DEEP ENGAGEMENT',
    desc: 'Turn members into active participants',
    boxClass: 'icon-box-people',
    Icon: Users,
  },
  {
    title: 'STRONGER LOYALTY',
    desc: 'Build lasting community relationships',
    boxClass: 'icon-box-tomorrow',
    Icon: Heart,
  },
  {
    title: 'SHARED GROWTH',
    desc: 'Create value for brands and people',
    boxClass: 'icon-box-impact',
    Icon: Sprout,
  },
  {
    title: 'COMPOUNDING IMPACT',
    desc: 'Turn engagement into sustained growth',
    boxClass: 'icon-box-value',
    Icon: TrendingUp,
  },
];

export default function GamifiedFlywheel({ setCurrentPage }) {
  return (
    <section className="py-5 bg-white" id="community-flywheel">
      <div className="flywheel-app container">
        <div className="header-section text-center mx-auto">
          <h2 className="enterprise-title-main">
            Gamified Community <span>Infrastructure</span>
          </h2>
          <p className="enterprise-description-text mx-auto">
            Build at the intersection of culture, context, content, conversations, collaboration, community,
            commerce, gamification, safe space and care console to set in motion The Community Flywheel.
          </p>
        </div>

        {/* Desktop & Tablet Native Flywheel Canvas */}
        <div className="gflywheel-canvas-container d-none d-md-flex">
          <div className="gflywheel-canvas">
            <svg className="orbit-svg-layer" viewBox="0 0 1060 900">
              <circle className="dashed-orbit-outer" cx="530" cy="450" r="395" />
              <circle className="dashed-orbit-inner" cx="530" cy="450" r="245" />
            </svg>

            <div className="center-core-wrapper">
              <div className="center-logo-disc">
                <ThricoEmblem size={68} />
                <div className="center-title">Thrico</div>
                <div className="center-subtitle">Community Flywheel</div>
              </div>
            </div>

            <div className="track-outer">
              {outerOrbitNodes.map((node) => {
                const IconComp = node.Icon;
                return (
                  <div
                    key={node.label}
                    className="orbit-node"
                    style={{ '--angle': `${node.angle}deg`, '--radius': '395px' }}
                  >
                    <div className="upright-outer">
                      <div className="outer-avatar-card">
                        <div className={`avatar-badge-wrapper ${node.bgClass}`}>
                          <img src={node.img} alt={node.label} className="avatar-img-circle" loading="eager" />
                          <div className={`mini-floating-badge ${node.badgeClass}`}>
                            <IconComp size={13} />
                          </div>
                        </div>
                        <div className="avatar-label-block">
                          <span className="avatar-title">{node.label}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="track-inner">
              {innerOrbitPills.map((pill) => {
                const IconComp = pill.Icon;
                return (
                  <div
                    key={pill.label}
                    className="orbit-node"
                    style={{ '--angle': `${pill.angle}deg`, '--radius': '245px' }}
                  >
                    <div className="upright-inner">
                      <div className="inner-pill-card">
                        <div className="pill-icon">
                          <IconComp size={18} />
                        </div>
                        <span className="pill-label">{pill.label}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Bootstrap Fallback */}
        <div className="row g-2 d-md-none my-4 w-100">
          {outerOrbitNodes.map((node) => {
            const IconComp = node.Icon;
            return (
              <div key={node.label} className="col-4 text-center">
                <div className="p-2 border rounded-3 bg-white h-100 d-flex flex-column align-items-center justify-content-center gap-1">
                  <div className={`mini-floating-badge position-static ${node.badgeClass}`}>
                    <IconComp size={12} />
                  </div>
                  <span className="avatar-title" style={{ fontSize: '9.5px' }}>
                    {node.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom 4 Pillars Container */}
        <div className="bottom-features-container">
          {flywheelPillars.map((item) => {
            const IconComp = item.Icon;
            return (
              <div key={item.title} className="feature-card">
                <div className={`feature-icon-box ${item.boxClass}`}>
                  <IconComp size={19} />
                </div>
                <div className="feature-text-block">
                  <div className="feature-title">{item.title}</div>
                  <div className="feature-subtext">{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-4">
          <a
            href="#roi-calculator"
            className="thrico-btns"
            onClick={(e) => {
              if (setCurrentPage) {
                e.preventDefault();
                setCurrentPage('roi-calculator');
              }
            }}
          >
            Calculate Community ROI
          </a>
        </div>
      </div>
    </section>
  );
}
