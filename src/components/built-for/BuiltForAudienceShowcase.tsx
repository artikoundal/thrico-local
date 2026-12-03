'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import BuiltForIcon from './BuiltForIcons';
import EnterpriseTabSwitcher from './EnterpriseTabSwitcher';

const APPLE_LOGO_PATH =
  'M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.07-7.77-7.94-12.21-14.63-6.22-9.41-11.09-20.08-14.61-32.02-3.52-11.94-5.28-23.2-5.28-33.78 0-14.28 3.52-26.06 10.56-35.34 7.04-9.28 15.86-14.03 26.47-14.25 4.36 0 9.29 1.15 14.81 3.44 5.51 2.29 9.38 3.5 11.61 3.63 2.02-.13 5.95-1.39 11.78-3.77 5.83-2.38 10.74-3.47 14.74-3.29 12.08.64 21.69 4.96 28.84 12.97-10.56 6.42-15.7 15.35-15.42 26.8.28 9.07 3.73 16.66 10.36 22.78 6.63 6.12 14.46 9.53 23.49 10.23-2.12 6.63-4.7 13.43-7.75 20.4zM119.22 33.64c0-7.24 2.66-14.07 7.99-20.49 5.33-6.42 11.83-10.46 19.5-12.13.78 1.11 1.25 2.28 1.41 3.52.47 4.14-.35 8.65-2.46 13.53-2.11 4.88-5.2 9.02-9.28 12.43-4.08 3.41-8.31 5.39-12.7 5.94-.65-.93-1.11-1.87-1.38-2.8z';

function Phone3DShowcase({ screens = [], popCards = [] }) {
  const viewportRef = useRef(null);
  const rotatorRef = useRef(null);
  const animRef = useRef(null);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    rotY: 0,
    rotX: 0,
    moved: false,
  });

  const [currentPhase, setCurrentPhase] = useState(1);
  const rotYRef = useRef(0);
  const rotXRef = useRef(0);

  const applyTransform = useCallback((y, x, zTilt = 0) => {
    rotYRef.current = y;
    rotXRef.current = x;
    if (rotatorRef.current) {
      rotatorRef.current.style.transform = `rotateY(${y}deg) rotateX(${x}deg) rotateZ(${zTilt}deg)`;
    }
  }, []);

  // Hover & click flip 360deg swapping phase mid-spin
  const triggerFlip = useCallback(
    (targetPhase) => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      const startY = rotYRef.current;
      const startX = rotXRef.current;
      const endY = startY + 360;
      const duration = 850;
      const startTime = performance.now();
      let swapped = false;

      const step = (now) => {
        const elapsed = Math.min(1, (now - startTime) / duration);
        // easeInOutCubic
        const eased =
          elapsed < 0.5
            ? 4 * elapsed * elapsed * elapsed
            : 1 - Math.pow(-2 * elapsed + 2, 3) / 2;

        const curY = startY + (endY - startY) * eased;
        const curX = startX * (1 - eased);
        applyTransform(curY, curX, Math.sin(elapsed * Math.PI) * 3);

        if (!swapped && elapsed >= 0.48) {
          swapped = true;
          setCurrentPhase(targetPhase);
        }

        if (elapsed < 1) {
          animRef.current = requestAnimationFrame(step);
        } else {
          applyTransform(0, 0, 0);
          animRef.current = null;
        }
      };

      animRef.current = requestAnimationFrame(step);
    },
    [applyTransform]
  );

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (dragRef.current.active || animRef.current) return;
    const vp = viewportRef.current;
    if (!vp) return;
    const rect = vp.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    applyTransform(nx * 24, -ny * 14, 0);
  };

  const handleMouseLeave = () => {
    if (dragRef.current.active || animRef.current) return;
    applyTransform(0, 0, 0);
  };

  const handlePointerDown = (e) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      rotY: rotYRef.current,
      rotX: rotXRef.current,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active || animRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
      dragRef.current.moved = true;
    }
    const nextY = dragRef.current.rotY + dx * 0.45;
    const nextX = Math.max(-25, Math.min(25, dragRef.current.rotX - dy * 0.25));
    applyTransform(nextY, nextX, 0);
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    const wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    if (!wasMoved) {
      const nextPhase = currentPhase === 1 ? 2 : 1;
      triggerFlip(nextPhase);
    } else {
      applyTransform(0, 0, 0);
    }
  };

  const screen1 = screens[0] || '';
  const screen2 = screens[1] || screen1;

  return (
    <section className="showcase-section section-branded-app">
      <div
        className="showcase-viewport"
        ref={viewportRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        title="Click or drag to flip view"
      >
        <div className="levitation-rig">
          <div className="phone-3d-rotator" ref={rotatorRef}>
            <div className="iphone-chassis">
              <div className="iphone-back">
                <svg className="back-apple-logo" viewBox="0 0 170 170" aria-hidden="true">
                  <path d={APPLE_LOGO_PATH} />
                </svg>
                <div className="camera-bump">
                  <div className="lens-ring lens-top-left" />
                  <div className="lens-ring lens-bottom-left" />
                  <div className="lens-ring lens-right" />
                  <div className="flash-circle" />
                  <div className="lidar-dot" />
                </div>
              </div>

              <div className="iphone-front">
                <div className="screen-container">
                  <div className={`screen-phase phase-screen${currentPhase === 1 ? ' active' : ''}`}>
                    <img src={screen1} alt="Community App View 1" className="screen-full-img" />
                  </div>
                  <div className={`screen-phase phase-screen${currentPhase === 2 ? ' active' : ''}`}>
                    <img src={screen2} alt="Community App View 2" className="screen-full-img" />
                  </div>
                </div>
              </div>
            </div>

            <div className="floating-layer active">
              {popCards.map((card, idx) => (
                <div
                  key={idx}
                  className={card.classes}
                  title={card.title}
                >
                  <img src={card.src} alt={card.alt || card.title} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureColumn({ group }) {
  if (!group) return null;
  return (
    <div className="audience-features-col">
      {group.heading && <h3 className="minor-heading">{group.heading}</h3>}
      {(group.items || []).map((item, idx) => (
        <div className="audience-feature-block" key={idx}>
          <div className="audience-icon-badge">
            <BuiltForIcon name={item.icon} />
          </div>
          <div className="audience-feature-info">
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Interactive 2-column feature + central 3D flipping iPhone Showcase section.
 */
export default function BuiltForAudienceShowcase({ audience, spacingClass = 'bottom-space' }) {
  const [activeTab, setActiveTab] = useState('internal');
  const activePanel = audience.hasTabs ? audience.tabs?.[activeTab] : audience.panel;

  return (
    <section className={spacingClass}>
      <div className="enterprise-heading-box text-center">
        <h2 className="enterprise-title-main">{audience.title}</h2>
        <p className="enterprise-description-text">{audience.subtitle}</p>
        {audience.hasTabs && (
          <EnterpriseTabSwitcher
            activeTab={activeTab}
            onChange={setActiveTab}
            prefix="audience"
          />
        )}
      </div>

      <div className={`audience-showcase-section${audience.sectionExtraClass ? ` ${audience.sectionExtraClass}` : ''}`}>
        {activePanel && (
          <div
            key={audience.hasTabs ? activeTab : 'single'}
            className={`audience-showcase-box ${activePanel.boxClass || ''} audience-display-panel active`}
            id={audience.hasTabs ? `panel-${activeTab}` : 'panel-internal'}
          >
            <FeatureColumn group={activePanel.left} />

            <div className="audience-mobile-col">
              <Phone3DShowcase
                screens={activePanel.screens}
                popCards={activePanel.popCards}
              />
            </div>

            <FeatureColumn group={activePanel.right} />
          </div>
        )}
      </div>
    </section>
  );
}
