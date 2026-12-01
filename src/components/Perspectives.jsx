import React, { useState } from 'react';

const guides = [
  {
    index: 0,
    rotClass: 'ff-guides-r1',
    name: 'Prof. O.S. K.S. Sastri',
    role: 'Professor & Academic Leader',
    desc: 'Insights on creating academic community frameworks that foster peer-to-peer mentoring and collaborative research.',
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/08/27124836/profile7.png',
    video: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/10115347/Rachanya-Feedback-Sastri-Ji.mp4',
  },
  {
    index: 1,
    rotClass: 'ff-guides-r2',
    name: 'Additi Upadhyay',
    role: 'Community Strategist',
    desc: 'Strategies for unlocking high-engagement gamification rituals that turn passive followers into active ambassadors.',
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/02043212/Perspectives3.webp',
    video: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/11052631/Aditi.mp4',
  },
  {
    index: 2,
    rotClass: 'ff-guides-r3',
    name: 'Chaitanya Mehta',
    role: 'Founder & Builder',
    desc: 'Building a scalable D2C community that drives authentic user-generated content and repeat organic sales.',
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/02043213/Perspectives2.webp',
    video: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/11053544/Chaitanya-mehta.mp4',
  },
  {
    index: 3,
    rotClass: 'ff-guides-r4',
    name: 'Dipasha Gautum',
    role: 'Growth Lead',
    desc: 'How community retention loops multiply customer lifetime value while keeping customer acquisition cost minimal.',
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/02043211/Perspectives4.webp',
    video: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/10115351/Dipasha-Gautum-Feedback-reel-3.mp4',
  },
  {
    index: 4,
    rotClass: 'ff-guides-r5',
    name: 'Varun Deo Panwar',
    role: 'Brand Architect',
    desc: 'Why modern consumer brands need owned community real estate instead of relying entirely on third-party algorithms.',
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/02043210/Perspectives6.webp',
    video: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/11053555/varun-deo-panwar-1.mp4',
  },
  {
    index: 5,
    rotClass: 'ff-guides-r6',
    name: 'Srishti Gond',
    role: 'Creator Advocate',
    desc: 'Monetizing creator communities through digital coin rewards, exclusive spaces, and direct merchandise drops.',
    img: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/02043209/Perspectives5.webp',
    video: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/10114853/SrishtiFeedback-reel.mp4',
  },
];

export default function Perspectives({ setCurrentPage }) {
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [activeDot, setActiveDot] = useState(0);

  const openModal = (guide) => {
    setSelectedPerson(guide);
    setIsMuted(false);
  };

  const closeModal = () => {
    setSelectedPerson(null);
  };

  const navigateModal = (direction) => {
    if (!selectedPerson) return;
    const currentIndex = guides.findIndex((g) => g.name === selectedPerson.name);
    let nextIndex = currentIndex + direction;
    if (nextIndex < 0) nextIndex = guides.length - 1;
    if (nextIndex >= guides.length) nextIndex = 0;
    setSelectedPerson(guides[nextIndex]);
  };

  return (
    <>
      <section className="team-sec top-space" id="perspectives-section">
        <div className="ff-guides-section">
          <div className="ff-guides-intro">
            <h2 className="main-heading">Perspectives on Building Thriving Communities</h2>
            <p>Explore expert insights, success stories, and strategies to build thriving, engaged communities</p>
          </div>

          <div className="ff-guides-photo-row">
            {guides.map((item, idx) => (
              <div
                key={idx}
                className={`ff-guides-photo-card ${item.rotClass}`}
                data-index={item.index}
                onClick={() => openModal(item)}
                onMouseEnter={(e) => {
                  const vid = e.currentTarget.querySelector('video');
                  if (vid) vid.play().catch(() => {});
                }}
                onMouseLeave={(e) => {
                  const vid = e.currentTarget.querySelector('video');
                  if (vid) {
                    vid.pause();
                    vid.currentTime = 0;
                  }
                }}
              >
                <img src={item.img} alt={item.name} loading="eager" />
                <video src={item.video} muted loop playsInline preload="none" />
              </div>
            ))}
          </div>

          <div className="ff-guides-nav-dots" aria-label="Perspectives Carousel Navigation">
            {guides.map((g, idx) => (
              <button
                key={idx}
                type="button"
                className={`ff-guides-dot ${activeDot === idx ? 'active' : ''}`}
                onClick={() => {
                  setActiveDot(idx);
                  const cards = document.querySelectorAll('.ff-guides-photo-card');
                  if (cards[idx]) {
                    cards[idx].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                  }
                }}
                aria-label={`Perspective ${idx + 1}`}
              />
            ))}
          </div>

          <div className="text-center">
            <a
              className="thrico-btns mt-lg-5 mt-md-5 mt-sm-3 mt-3"
              href="#blog"
              onClick={(e) => {
                if (setCurrentPage) {
                  e.preventDefault();
                  setCurrentPage('blog');
                }
              }}
            >
              View More
            </a>
          </div>
        </div>
      </section>

      {selectedPerson && (
        <div
          className="ff-guides-modal-overlay is-open"
          style={{
            display: 'flex',
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.85)',
            zIndex: 99999,
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
          onClick={closeModal}
        >
          <div
            className="ff-guides-modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '840px',
              background: '#070709',
              borderRadius: '24px',
              overflow: 'hidden',
              padding: '24px',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <button
              className="ff-guides-modal-close"
              aria-label="Close modal"
              onClick={closeModal}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                zIndex: 10,
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: '#fff',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>

            <div className="ff-guides-modal-top" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 320px) 1fr', gap: '28px', alignItems: 'center' }}>
              <div className="ff-guides-modal-left" style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', aspectRatio: '9/16', maxHeight: '480px', backgroundColor: '#000' }}>
                <video
                  src={selectedPerson.video}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button
                  className="ff-guides-mute-btn"
                  aria-label="Toggle mute"
                  onClick={() => setIsMuted(!isMuted)}
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    background: 'rgba(0,0,0,0.6)',
                    border: 'none',
                    color: '#fff',
                    borderRadius: '50%',
                    width: '36px',
                    height: '36px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {isMuted ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="1" y1="1" x2="23" y2="23" />
                      <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6" />
                      <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                    </svg>
                  )}
                </button>
              </div>

              <div className="ff-guides-modal-right">
                <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>
                  {selectedPerson.name}
                </h2>
                <p style={{ color: '#0866FF', fontWeight: 600, fontSize: '14px', marginBottom: '16px' }}>
                  {selectedPerson.role}
                </p>
                <div style={{ color: '#cbd5e1', fontSize: '15px', lineHeight: 1.7, marginBottom: '24px' }}>
                  {selectedPerson.desc}
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <button
                    type="button"
                    onClick={() => navigateModal(-1)}
                    className="thrico-btns"
                  >
                    &larr; Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateModal(1)}
                    className="thrico-btns"
                  >
                    Next &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

