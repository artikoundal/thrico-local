'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  MessageSquareMore,
  FileText,
  Video,
  CalendarDays,
  BriefcaseBusiness,
  PartyPopper,
  UsersRound,
  Layers,
  HandCoins,
} from 'lucide-react';

const TOP_ROW_ICONS = [
  { Icon: MessageSquareMore, color: '#64748b', label: 'Discussions' },
  { Icon: FileText, color: '#22c55e', label: 'Documents' },
  { Icon: Video, color: '#f97316', label: 'Video' },
  { Icon: CalendarDays, color: '#1e293b', label: 'Events' },
  { Icon: BriefcaseBusiness, color: '#d97706', label: 'Jobs' },
  { Icon: PartyPopper, color: '#a855f7', label: 'Celebrations' },
  { Icon: UsersRound, color: '#ef4444', label: 'Members' },
  { Icon: Layers, color: '#10b981', label: 'Modules' },
  { Icon: HandCoins, color: '#0ea5e9', label: 'Rewards' },
];

const BOTTOM_ROW_ICONS = [
  ...TOP_ROW_ICONS.slice(5),
  ...TOP_ROW_ICONS.slice(0, 5),
];

export default function DualMarquee({ setCurrentPage }) {
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const [baseRepeats, setBaseRepeats] = useState(4);

  const totalCopies = baseRepeats * 2;
  const topItems = Array.from({ length: totalCopies }, () => TOP_ROW_ICONS).flat();
  const bottomItems = Array.from({ length: totalCopies }, () => BOTTOM_ROW_ICONS).flat();

  useEffect(() => {
    const syncMarquee = () => {
      const topTrack = topRef.current;
      const bottomTrack = bottomRef.current;
      const sampleTrack = topTrack || bottomTrack;
      if (!sampleTrack) return;

      const styles = window.getComputedStyle(sampleTrack);
      const gap = parseFloat(styles.columnGap || styles.gap) || 16;
      const fullSpan = sampleTrack.scrollWidth + gap;
      const singleSetWidth = fullSpan / totalCopies;

      if (singleSetWidth > gap) {
        const neededBase = Math.max(3, Math.ceil(window.innerWidth / singleSetWidth) + 1);
        if (neededBase !== baseRepeats) {
          setBaseRepeats(neededBase);
          return;
        }
      }

      const speed = window.innerWidth <= 768 ? 48 : 54;
      [topTrack, bottomTrack].forEach((track) => {
        if (!track) return;
        const tStyles = window.getComputedStyle(track);
        const tGap = parseFloat(tStyles.columnGap || tStyles.gap) || 16;
        const shiftWidth = (track.scrollWidth + tGap) / 2;
        if (shiftWidth <= 0) return;

        const duration = Math.max(8, Math.round(shiftWidth / speed));
        track.style.setProperty('--shift', `-${shiftWidth}px`);
        track.style.animationDuration = `${duration}s`;
      });
    };

    const rafId = window.requestAnimationFrame(syncMarquee);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncMarquee) : null;
    if (ro) {
      if (topRef.current) ro.observe(topRef.current);
      if (bottomRef.current) ro.observe(bottomRef.current);
    }
    window.addEventListener('resize', syncMarquee, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', syncMarquee);
    };
  }, [baseRepeats, totalCopies]);

  return (
    <section className="logos-slider-section" id="integrations">
      <div className="integrations-wrapper">
        <div className="fade-left" />
        <div className="fade-right" />

        <div ref={topRef} className="marquee-track left" id="row-top">
          {topItems.map(({ Icon: IconComp, color, label }, idx) => (
            <div key={`left-${idx}`} className="icon-box" title={label}>
              <IconComp size={24} color={color} />
            </div>
          ))}
        </div>

        <div ref={bottomRef} className="marquee-track right" id="row-bottom">
          {bottomItems.map(({ Icon: IconComp, color, label }, idx) => (
            <div key={`right-${idx}`} className="icon-box" title={label}>
              <IconComp size={24} color={color} />
            </div>
          ))}
        </div>

        <div className="center-logo-container">
          <div className="center-logo">
            <img
              src="https://thrico.com/wp-content/uploads/2026/07/cropped-Thrico_App_Icon_Color-1.png"
              alt="Thrico logo"
            />
          </div>
        </div>
      </div>

      <div className="text-center">
        <a
          className="thrico-btns mt-4"
          href="/solutions"
          onClick={(e) => {
            if (setCurrentPage) {
              e.preventDefault();
              setCurrentPage('solutions');
            }
          }}
        >
          Explore Solutions
        </a>
      </div>
    </section>
  );
}
