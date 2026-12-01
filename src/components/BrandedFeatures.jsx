import React from 'react';

const features = [
  {
    themeClass: 't-mod-top',
    tagIdx: 0,
    pillText: 'Branded Mobile App',
    titleMain: 'Branded App.',
    titleAccent: 'Owned Community.',
    descLead: 'Deliver a native mobile experience that keeps your community connected, engaged, and always within reach.',
    bullets: ['iOS & Android', 'Push Notifications', 'Custom Navigation', 'App Store Submission', 'Native Member Experience'],
    descSub: 'A fully branded mobile app delivering seamless community engagement, personalized experiences, and real-time interaction for members.',
    videoSrc: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/10100414/branded.mp4',
    targetPage: 'enterprise',
  },
  {
    themeClass: 't-mod-tangerine',
    tagIdx: 1,
    pillText: 'Gamification',
    titleMain: 'Reward Participation.',
    titleAccent: 'Drive Engagement.',
    descLead: 'Turn everyday interactions into rewarding experiences that boost engagement and keep members engaging.',
    bullets: ['Points', 'Badges', 'Leaderboards', 'Rewards', 'Daily Streaks', 'Games'],
    descSub: 'Turn community participation into an engaging experience with gamification. Motivate members through points, badges, ranks & rewards.',
    videoSrc: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/10113948/Reward.mp4',
    targetPage: 'gamification',
  },
  {
    themeClass: 't-mod-lime',
    tagIdx: 2,
    pillText: 'Branded Website',
    titleMain: 'Your Brand.',
    titleAccent: 'Your Website.',
    descLead: 'Create a fully branded online destination that reflects your identity and grows your community',
    bullets: ['Custom Domain', 'Website Builder', 'Landing Pages', 'SEO & Analytics', 'Brand Customisation'],
    descSub: 'Create a powerful digital presence with a fully branded website built around your community. Showcase your brand, content, events, offerings, and member experiences.',
    videoSrc: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/09055703/Branded-Website-1.mp4',
    targetPage: 'startup',
  },
  {
    themeClass: 't-mod-dragonfruit t-mod-end',
    tagIdx: 3,
    pillText: 'Branded Emails',
    titleMain: 'Personalized Emails.',
    titleAccent: 'Branded Experiences.',
    descLead: 'Strengthen every interaction with beautifully branded emails that inform, engage, and convert.',
    bullets: ['Custom Email Templates', 'Branded Sender Domain', 'Automated Campaigns', 'Email Journeys', 'Performance Analytics'],
    descSub: 'Build stronger connections with branded email communication designed for your community. Send announcements, newsletters, updates, offers, and personalized messages directly to members.',
    videoSrc: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/09055603/email-branding.mp4',
    targetPage: 'enterprise-suite',
  },
];

export default function BrandedFeatures({ setCurrentPage }) {
  return (
    <section className="section-thrive-home-features" id="branded-community">
      <div className="t-container-regular">
        <div className="thrive-feature_list top-space bottom-space">
          <div className="compounding-sec-header">
            <div className="enterprise-heading-box">
              <h2 className="enterprise-title-main">Build Your Branded Community</h2>
              <p className="enterprise-description-text">
                Launch a fully white-label community with branded apps – iOS &amp; Android,<br /> community web
                portal, emails and member experiences – powered by Thrico.
              </p>
            </div>
          </div>

          {features.map((item, index) => (
            <div key={index} className={`thrive-feature_theme ${item.themeClass}`}>
              <div className="thrive-feature_item">
                <div className="thrive-feature_left">
                  <div className="t-util-stack-sm">
                    <div className="thrive-feature_tag">
                      {[0, 1, 2, 3].map((pIdx) => (
                        <div
                          key={pIdx}
                          className={`thrive-feature_pill ${pIdx === item.tagIdx ? 't-mod-active' : ''}`}
                        >
                          {pIdx === item.tagIdx && (
                            <div className="t-eyebrow-text">{item.pillText}</div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="t-util-stack-rg">
                      <div className="thrive-feature_title">
                        <h3 className="t-heading-h3 t-util-text-balance">
                          {item.titleMain} <br />
                          <span className="thrive-feature_span">{item.titleAccent}</span>
                        </h3>
                      </div>

                      <div className="thrive-feature_description">
                        <p className="t-text-regular t-util-text-balance">{item.descLead}</p>
                      </div>

                      <ul className="best-for-list">
                        {item.bullets.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>

                      <div className="thrive-feature_description">
                        <p className="t-text-regular t-util-text-balance">{item.descSub}</p>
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
                        href={`#${item.targetPage}`}
                        onClick={(e) => {
                          if (setCurrentPage) {
                            e.preventDefault();
                            setCurrentPage(item.targetPage);
                          }
                        }}
                        className="btn w-inline-block t-mod-card-light"
                      >
                        <div>Explore More</div>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="thrive-feature_right">
                  <div className="thrive-feature_img">
                    <div data-video-bg-init="" className="video-bg">
                      <div className="video-bg__iframe-wrapper">
                        <video
                          loop
                          muted
                          playsInline
                          autoPlay
                          className="video-bg__video"
                          src={item.videoSrc}
                        />
                      </div>
                    </div>
                    <div className="thrive-feature_spacer">
                      <div className="thrive-feature_inside"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

