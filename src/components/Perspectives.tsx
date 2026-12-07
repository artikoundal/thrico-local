'use client';

import React, { useEffect, useRef, useState } from 'react';
import { DEFAULT_PERSPECTIVES } from '@/data/defaultPerspectives';
import { getYouTubeEmbedUrl } from '@/utils/videoUrl';

interface PerspectiveItem {
  _id?: string;
  firstName: string;
  fullName: string;
  role: string;
  desc: string;
  img: string;
  video: string;
  tags?: { icon: string; text: string }[];
  order?: number;
}

export default function Perspectives({ setCurrentPage }) {
  const [guides, setGuides] = useState<PerspectiveItem[]>(DEFAULT_PERSPECTIVES);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [activeDot, setActiveDot] = useState(0);
  const [tooltip, setTooltip] = useState({ visible: false, text: '', x: 0, y: 0 });

  const photoRowRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const dragStateRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  useEffect(() => {
    let cancelled = false;
    fetch('/api/perspectives', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!cancelled && json?.success && Array.isArray(json.data) && json.data.length > 0) {
          setGuides(json.data);
        }
      })
      .catch(() => {
        // Keep default fallback perspectives if API is unavailable
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedPerson = selectedIndex !== null ? guides[selectedIndex] : null;
  const prevPerson = selectedIndex !== null && selectedIndex > 0 ? guides[selectedIndex - 1] : null;
  const nextPerson =
    selectedIndex !== null && selectedIndex < guides.length - 1 ? guides[selectedIndex + 1] : null;

  const openModal = (index) => {
    setTooltip((prev) => ({ ...prev, visible: false }));
    setIsMuted(true);
    setSelectedIndex(index);
  };

  const closeModal = () => {
    setSelectedIndex(null);
  };

  // Lock page scroll & handle Escape key while modal is open
  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((idx) => (idx !== null && idx > 0 ? idx - 1 : idx));
        setIsMuted(true);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((idx) => (idx !== null && idx < guides.length - 1 ? idx + 1 : idx));
        setIsMuted(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, guides.length]);

  // Sync mute state & replay video reliably whenever selected guide changes
  useEffect(() => {
    const vid = modalVideoRef.current;
    if (!vid || selectedIndex === null) return;
    vid.muted = isMuted;
    vid.play().catch(() => {});
  }, [selectedIndex, isMuted]);

  const updateActiveDotFromScroll = () => {
    const row = photoRowRef.current;
    if (!row) return;
    const cards = cardRefs.current.filter(Boolean);
    if (cards.length === 0) return;

    const rowRect = row.getBoundingClientRect();
    const paddingLeft = parseFloat(window.getComputedStyle(row).paddingLeft) || 16;

    if (Math.ceil(row.scrollLeft + row.clientWidth) >= row.scrollWidth - 15) {
      setActiveDot(guides.length - 1);
      return;
    }

    let closestIdx = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const cardRect = card.getBoundingClientRect();
      const diff = Math.abs(cardRect.left - rowRect.left - paddingLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setActiveDot(closestIdx);
  };

  const scrollToCard = (idx) => {
    setActiveDot(idx);
    const row = photoRowRef.current;
    const card = cardRefs.current[idx];
    if (!row || !card) return;
    const rowRect = row.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const paddingLeft = parseFloat(window.getComputedStyle(row).paddingLeft) || 16;
    const scrollTarget = row.scrollLeft + (cardRect.left - rowRect.left) - paddingLeft;
    row.scrollTo({ left: scrollTarget, behavior: 'smooth' });
  };

  const handleRowMouseDown = (e) => {
    const row = photoRowRef.current;
    if (!row) return;
    dragStateRef.current = {
      active: true,
      startX: e.pageX - row.offsetLeft,
      scrollLeft: row.scrollLeft,
      moved: false,
    };
  };

  const handleRowMouseMove = (e) => {
    const drag = dragStateRef.current;
    const row = photoRowRef.current;
    if (!drag.active || !row) return;
    const x = e.pageX - row.offsetLeft;
    const delta = x - drag.startX;
    if (Math.abs(delta) > 6) {
      drag.moved = true;
    }
    if (drag.moved && row.scrollWidth > row.clientWidth) {
      e.preventDefault();
      row.scrollLeft = drag.scrollLeft - delta * 1.5;
    }
  };

  const stopRowDrag = () => {
    dragStateRef.current.active = false;
  };

  const handleCardClick = (index) => {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }
    openModal(index);
  };

  return (
    <section className="team-sec top-space" id="perspectives-section">
      <div className="ff-guides-section">
        <div className="ff-guides-intro">
          <h2 className="main-heading">Perspectives on Building Thriving Communities</h2>
          <p>
            Explore expert insights, success stories, and strategies to build thriving, engaged
            communities
          </p>
        </div>

        <div
          className="ff-guides-photo-row"
          ref={photoRowRef}
          onScroll={updateActiveDotFromScroll}
          onMouseDown={handleRowMouseDown}
          onMouseMove={handleRowMouseMove}
          onMouseUp={stopRowDrag}
          onMouseLeave={stopRowDrag}
        >
          {guides.map((item, idx) => (
            <div
              key={item._id || `${item.fullName}-${idx}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`ff-guides-photo-card ff-guides-r${(idx % 6) + 1}`}
              data-index={idx}
              role="button"
              tabIndex={0}
              aria-label={`More about ${item.firstName}`}
              onClick={() => handleCardClick(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openModal(idx);
                }
              }}
              onMouseMove={(e) => {
                setTooltip((prev) => ({
                  ...prev,
                  visible: true,
                  text: `More about ${item.firstName}`,
                  x: e.clientX,
                  y: e.clientY - 15,
                }));
              }}
              onMouseEnter={(e) => {
                setTooltip({
                  visible: true,
                  text: `More about ${item.firstName}`,
                  x: e.clientX,
                  y: e.clientY - 15,
                });
                const vid = e.currentTarget.querySelector('video');
                if (vid) {
                  vid.style.display = 'block';
                  vid.play().catch(() => {});
                }
              }}
              onMouseLeave={(e) => {
                setTooltip((prev) => ({ ...prev, visible: false }));
                const vid = e.currentTarget.querySelector('video');
                if (vid) {
                  vid.pause();
                  vid.currentTime = 0;
                }
              }}
            >
              <img src={item.img} alt={item.fullName} loading="eager" />
              {!getYouTubeEmbedUrl(item.video) && (
                <video src={item.video} muted loop playsInline preload="metadata" />
              )}
            </div>
          ))}
        </div>

        <div
          className="ff-guides-nav-dots"
          id="ffGuidesNavDots"
          aria-label="Perspectives Carousel Navigation"
        >
          {guides.map((g, idx) => (
            <button
              key={g._id || `${g.fullName}-${idx}`}
              type="button"
              className={`ff-guides-dot ${activeDot === idx ? 'active' : ''}`}
              data-index={idx}
              onClick={() => scrollToCard(idx)}
              aria-label={`Perspective ${idx + 1}`}
            />
          ))}
        </div>

        <div className="text-center">
          <a
            className="thrico-btns mt-lg-5 mt-md-5 mt-sm-3 mt-3"
            href="/insights"
            onClick={(e) => {
              if (setCurrentPage) {
                e.preventDefault();
                setCurrentPage('insights');
              }
            }}
          >
            View More
          </a>
        </div>
      </div>

      {/* Cursor Tooltip */}
      <div
        className={`ff-guides-mouse-tooltip${tooltip.visible ? ' ff-guides-visible' : ''}`}
        id="ffGuidesMouseTooltip"
        style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
        aria-hidden={!tooltip.visible}
      >
        {tooltip.text}
      </div>

      {/* Modal */}
      <div
        className={`ff-guides-modal-overlay${selectedPerson ? ' ff-guides-active' : ''}`}
        id="ffGuidesModalOverlay"
        aria-hidden={!selectedPerson}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        {selectedPerson && (
          <div className="ff-guides-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ff-guides-modal-close"
              id="ffGuidesModalClose"
              aria-label="Close modal"
              onClick={closeModal}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>

            <div className="ff-guides-modal-top">
              <div className="ff-guides-modal-left">
                {getYouTubeEmbedUrl(selectedPerson.video) ? (
                  <iframe
                    key={selectedPerson.video}
                    src={getYouTubeEmbedUrl(selectedPerson.video) || ''}
                    title={`${selectedPerson.fullName} video`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <>
                <video
                  ref={modalVideoRef}
                  key={selectedPerson.video}
                  id="ffGuidesModalVideo"
                  src={selectedPerson.video}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                />
                <button
                  type="button"
                  className="ff-guides-mute-btn"
                  id="ffGuidesMuteBtn"
                  aria-label="Toggle mute"
                  onClick={() => setIsMuted((m) => !m)}
                >
                  {isMuted ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" />
                      <path d="m16.5 14.5 5-5" />
                      <path d="m16.5 9.5 5 5" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
                      <path d="M16 9a5 5 0 0 1 0 6" />
                      <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
                    </svg>
                  )}
                </button>
                  </>
                )}
              </div>

              <div className="ff-guides-modal-right">
                <h2 id="ffGuidesModalName">{selectedPerson.fullName}</h2>
                <p className="ff-guides-role" id="ffGuidesModalRole">
                  {selectedPerson.role}
                </p>
                <div className="ff-guides-desc" id="ffGuidesModalDesc">
                  <p>{selectedPerson.desc}</p>
                </div>
              </div>
            </div>

            <div className="ff-guides-modal-footer">
              <button
                type="button"
                className="ff-guides-nav-btn ff-guides-prev"
                id="ffGuidesModalPrev"
                style={{ visibility: prevPerson ? 'visible' : 'hidden' }}
                onClick={() => {
                  if (prevPerson) openModal(selectedIndex - 1);
                }}
              >
                {prevPerson && (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                    {`Meet ${prevPerson.firstName}`}
                  </>
                )}
              </button>

              <button
                type="button"
                className="ff-guides-nav-btn ff-guides-next"
                id="ffGuidesModalNext"
                style={{ visibility: nextPerson ? 'visible' : 'hidden' }}
                onClick={() => {
                  if (nextPerson) openModal(selectedIndex + 1);
                }}
              >
                {nextPerson && (
                  <>
                    {`Meet ${nextPerson.firstName}`}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
