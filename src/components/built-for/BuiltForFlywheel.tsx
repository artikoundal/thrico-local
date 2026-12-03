'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { FLYWHEEL_CENTER_LOGO_SVG } from '../../data/builtForVisuals';
import BuiltForIcon from './BuiltForIcons';
import { parseInlineStyle } from '../../utils/builtForUtils';
import EnterpriseTabSwitcher from './EnterpriseTabSwitcher';

const INNER_ARROW_TRANSFORMS = [
  'translate(530, 250) rotate(0)',
  'translate(671, 301) rotate(40)',
  'translate(746, 432) rotate(80)',
  'translate(720, 580) rotate(120)',
  'translate(605, 676) rotate(160)',
  'translate(455, 676) rotate(200)',
  'translate(340, 580) rotate(240)',
  'translate(314, 432) rotate(280)',
  'translate(389, 301) rotate(320)',
];

function FlywheelCanvasPanel({ data }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const updateScale = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;
      const width = container.offsetWidth || window.innerWidth;
      const scale = Math.min(1, Math.max(0.28, (width - 16) / 1060));
      container.style.setProperty('--flywheel-scale', String(scale));
      canvas.style.setProperty('--flywheel-scale', String(scale));
    };

    updateScale();
    let observer;
    if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
      observer = new ResizeObserver(updateScale);
      observer.observe(containerRef.current);
    }
    window.addEventListener('resize', updateScale);
    return () => {
      window.removeEventListener('resize', updateScale);
      observer?.disconnect();
    };
  }, [data]);

  const outerNodes = data?.outer || [];
  const innerNodes = data?.inner || [];
  const outcomesBar = data?.outcomesBar || [];

  return (
    <>
      <div className="gflywheel-canvas-container" ref={containerRef}>
        <div className="gflywheel-canvas" ref={canvasRef}>
          <div className="track-outer">
            <svg className="orbit-svg-layer" width="1060" height="940" viewBox="0 0 1060 940">
              <circle cx="530" cy="470" r="365" className="dashed-orbit-outer" />
            </svg>

            {outerNodes.map((node, idx) => (
              <div className="orbit-node" style={parseInlineStyle(node.style)} key={idx}>
                <div className="upright-outer">
                  <div className="outer-avatar-card">
                    <div className={`avatar-badge-wrapper ${node.bgClass || ''}`}>
                      <img
                        src={node.img}
                        alt={node.alt || node.title}
                        className="avatar-img-circle"
                      />
                      {node.badgeSvg && (
                        <div
                          className={`mini-floating-badge ${node.badgeClass || ''}`}
                          dangerouslySetInnerHTML={{ __html: node.badgeSvg }}
                        />
                      )}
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
                stroke="#2563eb"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.75"
              >
                {INNER_ARROW_TRANSFORMS.map((tx, idx) => (
                  <path key={idx} d="M -3 -4 L 3 0 L -3 4" transform={tx} />
                ))}
              </g>
            </svg>

            {innerNodes.map((node, idx) => (
              <div className="orbit-node" style={parseInlineStyle(node.style)} key={idx}>
                <div className="upright-inner">
                  <div className="inner-pill-card">
                    {node.iconSvg && (
                      <span
                        className="pill-icon"
                        dangerouslySetInnerHTML={{ __html: node.iconSvg }}
                      />
                    )}
                    <span className="pill-label">{node.label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="center-core-wrapper">
            <div
              className="center-logo-disc"
              dangerouslySetInnerHTML={{ __html: FLYWHEEL_CENTER_LOGO_SVG }}
            />
          </div>
        </div>
      </div>

      {outcomesBar.length > 0 && (
        <div className="card-outcomes flywheel-outcomes-bar">
          <div className="outcomes-items-container">
            {outcomesBar.map((item, idx) => (
              <Fragment key={idx}>
                {idx > 0 && <div className="outcome-divider" />}
                <div className="outcome-item">
                  <div
                    className="outcome-icon-badge"
                    style={parseInlineStyle(item.style)}
                  >
                    {item.icon ? (
                      <BuiltForIcon name={item.icon} style={parseInlineStyle(item.iconStyle)} />
                    ) : item.svg ? (
                      <span
                        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                        dangerouslySetInnerHTML={{ __html: item.svg }}
                      />
                    ) : null}
                  </div>
                  <div className="outcome-text-content">
                    <h4 className="outcome-title">{item.title}</h4>
                    <p className="outcome-desc">{item.desc}</p>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

/**
 * Interactive rotating Community Flywheel section with ResizeObserver viewport scaling.
 */
export default function BuiltForFlywheel({ flywheel, hasBottomSpace = false }) {
  const [activeTab, setActiveTab] = useState('internal');
  const activeData = flywheel.hasTabs ? flywheel.tabs?.[activeTab] : flywheel.data;

  return (
    <div className={`flywheel-app top-space${hasBottomSpace ? ' bottom-space' : ''}`}>
      <header className="header-section">
        <div className="enterprise-heading-box">
          <h2 className="enterprise-title-main">{flywheel.title}</h2>
          <p className="enterprise-description-text">{flywheel.subtitle}</p>
          {flywheel.hasTabs && (
            <EnterpriseTabSwitcher
              activeTab={activeTab}
              onChange={setActiveTab}
              prefix="flywheel"
            />
          )}
        </div>
      </header>

      <FlywheelCanvasPanel key={flywheel.hasTabs ? activeTab : 'single'} data={activeData} />
    </div>
  );
}
