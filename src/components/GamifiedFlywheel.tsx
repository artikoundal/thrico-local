'use client';

import React from 'react';
import { FLYWHEEL_CENTER_LOGO_SVG } from '../data/builtForVisuals';

const CHEVRONS = [
  { left: '63.681%', top: '12.412%', r: '20deg', color: '#395afa' },
  { left: '84.641%', top: '30.000%', r: '60deg', color: '#395afa' },
  { left: '89.392%', top: '56.946%', r: '100deg', color: '#395afa' },
  { left: '75.712%', top: '80.642%', r: '140deg', color: '#7c3aed' },
  { left: '50.000%', top: '90.000%', r: '180deg', color: '#7c3aed' },
  { left: '24.288%', top: '80.642%', r: '220deg', color: '#7c3aed' },
  { left: '10.608%', top: '56.946%', r: '260deg', color: '#059669' },
  { left: '15.359%', top: '30.000%', r: '300deg', color: '#059669' },
  { left: '36.319%', top: '12.412%', r: '340deg', color: '#059669' },
];

const FLYWHEEL_STEPS = [
  {
    num: 1,
    of: '01 / 09',
    phase: 'Attract',
    title: 'Engagement',
    desc: 'Feeds, events, streaks and challenges give members a reason to come back every day.',
    poweredBy: ['Conversations', 'Content', 'Communities'],
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120604/inner-circle-9.png',
    left: '50.000%',
    top: '10.000%',
    color: '#395afa',
    delay: '0.0s',
  },
  {
    num: 2,
    of: '02 / 09',
    phase: 'Attract',
    title: 'Content (UGC)',
    desc: 'Members post reviews, reels and answers, and earn points for quality contributions.',
    poweredBy: ['Content', 'Conversations', 'Coins'],
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120614/Inner-Circle1.png',
    left: '75.712%',
    top: '19.358%',
    color: '#395afa',
    delay: '2.5s',
  },
  {
    num: 3,
    of: '03 / 09',
    phase: 'Attract',
    title: 'Referrals',
    desc: 'Happy members invite friends with tracked links and are rewarded when they join.',
    poweredBy: ['Communities', 'Coins', 'Context'],
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120610/inner-circle-3.png',
    left: '89.392%',
    top: '43.054%',
    color: '#395afa',
    delay: '5.0s',
  },
  {
    num: 4,
    of: '04 / 09',
    phase: 'Convert & keep',
    title: 'Purchase',
    desc: 'Members buy in your shop with cash or points, and offers reach the right segment.',
    poweredBy: ['Commerce', 'Coins', 'Context'],
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120609/inner-circle-4.png',
    left: '84.641%',
    top: '70.000%',
    color: '#7c3aed',
    delay: '7.5s',
  },
  {
    num: 5,
    of: '05 / 09',
    phase: 'Convert & keep',
    title: 'Loyalty',
    desc: 'Tiers, badges and recognition give members a reason to choose you again.',
    poweredBy: ['Coins', 'Context', 'Communities'],
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120600/inner-circle-10.png',
    left: '63.681%',
    top: '87.588%',
    color: '#7c3aed',
    delay: '10.0s',
  },
  {
    num: 6,
    of: '06 / 09',
    phase: 'Convert & keep',
    title: 'Retention',
    desc: 'Customer 360 spots members drifting away so you can win them back early.',
    poweredBy: ['Context', 'Care Console', 'Conversations'],
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120605/inner-circle-8.png',
    left: '36.319%',
    top: '87.588%',
    color: '#7c3aed',
    delay: '12.5s',
  },
  {
    num: 7,
    of: '07 / 09',
    phase: 'Belong',
    title: 'Rewards',
    desc: 'Points turn into vouchers, merch and experiences members actually want.',
    poweredBy: ['Coins', 'Commerce'],
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120608/inner-circle-5.png',
    left: '15.359%',
    top: '70.000%',
    color: '#059669',
    delay: '15.0s',
  },
  {
    num: 8,
    of: '08 / 09',
    phase: 'Belong',
    title: 'Purpose',
    desc: 'Groups, mentoring and shared causes give members a reason beyond rewards.',
    poweredBy: ['Collaborations', 'Communities'],
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120606/inner-circle-7.png',
    left: '10.608%',
    top: '43.054%',
    color: '#059669',
    delay: '17.5s',
  },
  {
    num: 9,
    of: '09 / 09',
    phase: 'Belong',
    title: 'Safe Space',
    desc: 'AI moderation and privacy controls keep every conversation respectful.',
    poweredBy: ['Care Console', 'Confidentiality'],
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120613/inner-circle-2.png',
    left: '24.288%',
    top: '19.358%',
    color: '#059669',
    delay: '20.0s',
  },
];

const FLYWHEEL_PHASES = [
  {
    title: 'Attract',
    subtitle: 'Get members talking and inviting others',
    color: '#395afa',
    stepRange: [0, 3],
  },
  {
    title: 'Convert & keep',
    subtitle: 'Turn activity into revenue and loyalty',
    color: '#7c3aed',
    stepRange: [3, 6],
  },
  {
    title: 'Belong',
    subtitle: 'Give members reasons to stay for good',
    color: '#059669',
    stepRange: [6, 9],
  },
];

const FLYWHEEL_OUTCOMES = [
  { title: 'Deep Engagement', desc: 'Members show up daily because every action counts.' },
  { title: 'Stronger Loyalty', desc: 'Rewards and recognition turn members into regulars.' },
  { title: 'Shared Growth', desc: 'Referrals and UGC bring the next members in.' },
  { title: 'Compounding Impact', desc: 'Each loop makes the next one cheaper and faster.' },
];

export default function GamifiedFlywheel({ setCurrentPage }) {
  const handleRoiClick = (e) => {
    if (setCurrentPage) {
      e.preventDefault();
      setCurrentPage('roi-calculator');
    }
  };

  return (
    <section className="cfw-section top-space bottom-space" id="flywheel">
      <div className="cfw-wrap cfw-stack">
        <div className="compounding-sec-header cfw-head">
          <div className="enterprise-heading-box">
            <h2 className="enterprise-title-main">
              Gamified
              <br />
              Community Flywheel
            </h2>
            <p className="enterprise-description-text">
              Build at the intersection of culture, context, content, conversations, collaboration,
              community, commerce, gamification, safe space and care console to set in motion The Community
              Flywheel.
            </p>
          </div>
        </div>

        <ol className="cfw-sr-only">
          {FLYWHEEL_STEPS.map((step) => (
            <li key={step.num}>
              {step.title} ({step.phase}): {step.desc} Powered by {step.poweredBy.join(', ')}.
            </li>
          ))}
        </ol>

        <div className="cfw-fw" aria-hidden="true">
          <div className="cfw-wheel">
            <svg viewBox="0 0 100 100">
              <circle className="cfw-track" cx="50" cy="50" r="40" />
              <circle cx="50" cy="50" r="40" pathLength="360" stroke="#395afa" strokeDasharray="114 246" strokeDashoffset="17" />
              <circle cx="50" cy="50" r="40" pathLength="360" stroke="#7c3aed" strokeDasharray="114 246" strokeDashoffset="-103" />
              <circle cx="50" cy="50" r="40" pathLength="360" stroke="#059669" strokeDasharray="114 246" strokeDashoffset="-223" />
            </svg>
            <div className="cfw-ring2" />
            <div className="cfw-runner" />

            {CHEVRONS.map((c, idx) => (
              <span
                key={idx}
                className="cfw-chev"
                style={{ left: c.left, top: c.top, '--r': c.r, color: c.color }}
              >
                &rsaquo;
              </span>
            ))}

            <div className="cfw-hub">
              <span
                className="cfw-hub-logo"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: FLYWHEEL_CENTER_LOGO_SVG }}
              />
            </div>

            {FLYWHEEL_STEPS.map((step, i) => (
              <div
                key={step.num}
                className="cfw-st"
                style={{
                  left: step.left,
                  top: step.top,
                  '--c': step.color,
                  '--i': i,
                  '--d': step.delay,
                }}
              >
                <span className="cfw-dot">
                  <img src={step.img} alt={step.title} loading="lazy" decoding="async" />
                  <span className="cfw-num">{step.num}</span>
                </span>
                <span className="cfw-lb">{step.title}</span>
              </div>
            ))}
          </div>

          <div className="cfw-side">
            <div className="cfw-now">
              <div className="cfw-now-h">
                <span>Now in the loop</span>
                <em>Hover to pause</em>
              </div>
              <div className="cfw-caps">
                {FLYWHEEL_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="cfw-cap-i"
                    style={{ '--c': step.color, '--d': step.delay }}
                  >
                    <div className="cfw-cap-top">
                      <span className="cfw-cap-n" style={{ background: step.color }}>
                        {step.num}
                      </span>
                      <span className="cfw-cap-ph" style={{ color: step.color }}>
                        {step.phase}
                      </span>
                      <span className="cfw-cap-of">{step.of}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                    <div className="cfw-chips">
                      <small>Powered by</small>
                      {step.poweredBy.map((chip) => (
                        <span key={chip}>{chip}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="cfw-bar">
                <i />
              </div>
            </div>

            <div className="cfw-legend">
              {FLYWHEEL_PHASES.map((phase) => (
                <div className="cfw-lg" style={{ '--c': phase.color }} key={phase.title}>
                  <div className="cfw-lg-h">
                    <i />
                    <b>{phase.title}</b>
                    <small>{phase.subtitle}</small>
                  </div>
                  <div className="cfw-lg-s">
                    {FLYWHEEL_STEPS.slice(phase.stepRange[0], phase.stepRange[1]).map((step) => (
                      <span key={step.num} style={{ '--c': phase.color, '--d': step.delay }}>
                        <b>{step.num}</b>
                        {step.title}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="cfw-outcomes">
          {FLYWHEEL_OUTCOMES.map((item) => (
            <div key={item.title}>
              <b>{item.title}</b>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="cfw-cta">
          <a
            className="thrico-btns cfw-roi-btn"
            href="/roi-calculator"
            onClick={handleRoiClick}
          >
            Calculate Community ROI
          </a>
        </div>
      </div>
    </section>
  );
}
