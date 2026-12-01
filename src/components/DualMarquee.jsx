import React, { useEffect, useRef } from 'react';
import {
  MessageSquare,
  FileText,
  Video,
  Calendar,
  Briefcase,
  PartyPopper,
  Users,
  Layers,
  Coins,
} from 'lucide-react';
import ThricoEmblem from './ThricoEmblem';

const colorfulIcons = [
  { Icon: MessageSquare, color: '#64748b' },
  { Icon: FileText, color: '#22c55e' },
  { Icon: Video, color: '#f97316' },
  { Icon: Calendar, color: '#1e293b' },
  { Icon: Briefcase, color: '#d97706' },
  { Icon: PartyPopper, color: '#a855f7' },
  { Icon: Users, color: '#ef4444' },
  { Icon: Layers, color: '#10b981' },
  { Icon: Coins, color: '#0ea5e9' },
];

export default function DualMarquee({ setCurrentPage }) {
  const topRef = useRef(null);
  const bottomRef = useRef(null);

  const tripleList = [...colorfulIcons, ...colorfulIcons, ...colorfulIcons];

  useEffect(() => {
    const updateShift = () => {
      [topRef.current, bottomRef.current].forEach((track) => {
        if (!track) return;
        const shift = -(track.scrollWidth / 3);
        track.style.setProperty('--shift', `${shift}px`);
      });
    };

    updateShift();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateShift) : null;
    if (ro) {
      if (topRef.current) ro.observe(topRef.current);
      if (bottomRef.current) ro.observe(bottomRef.current);
    }
    window.addEventListener('resize', updateShift);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', updateShift);
    };
  }, []);

  return (
    <section className="logos-slider-section" id="integrations">
      <div className="integrations-wrapper">
        <div className="fade-left"></div>
        <div className="fade-right"></div>

        <div ref={topRef} className="marquee-track left" id="row-top">
          {tripleList.map(({ Icon: IconComp, color }, idx) => (
            <div key={`left-${idx}`} className="icon-box">
              <IconComp size={24} color={color} />
            </div>
          ))}
        </div>

        <div ref={bottomRef} className="marquee-track right" id="row-bottom">
          {tripleList.map(({ Icon: IconComp, color }, idx) => (
            <div key={`right-${idx}`} className="icon-box">
              <IconComp size={24} color={color} />
            </div>
          ))}
        </div>

        <div className="center-logo-container">
          <div className="center-logo d-flex align-items-center justify-content-center">
            <ThricoEmblem size={64} />
          </div>
        </div>
      </div>

      <div className="text-center">
        <a
          className="thrico-btns mt-4"
          href="#enterprise-suite"
          onClick={(e) => {
            if (setCurrentPage) {
              e.preventDefault();
              setCurrentPage('enterprise-suite');
            }
          }}
        >
          Explore Solutions
        </a>
      </div>
    </section>
  );
}
