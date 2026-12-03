'use client';

import { Fragment, useEffect, useId, useMemo, useRef, useState } from 'react';
import { DIAGRAM_CONNECTOR_SVGS } from '../../data/builtForVisuals';
import BuiltForIcon from './BuiltForIcons';
import { scopeSvgIds } from '../../utils/builtForUtils';
import EnterpriseTabSwitcher from './EnterpriseTabSwitcher';

/**
 * 9-node Gamified Community Infrastructure diagram with animated SVG connectors and mobile cards.
 */
export default function BuiltForDiagramSection({ diagram }) {
  const [activeTab, setActiveTab] = useState('internal');
  const diagramRef = useRef(null);
  const uid = useId().replace(/:/g, '');

  const currentData = diagram.hasTabs ? diagram.tabs?.[activeTab] : diagram.data;
  const connectorKey =
    typeof diagram.connectorKey === 'object'
      ? diagram.connectorKey[activeTab]
      : diagram.connectorKey;

  const scopedConnectorSvg = useMemo(
    () => scopeSvgIds(DIAGRAM_CONNECTOR_SVGS[connectorKey] || DIAGRAM_CONNECTOR_SVGS.d2c, `diag_${uid}_${activeTab}`),
    [connectorKey, uid, activeTab]
  );

  useEffect(() => {
    const el = diagramRef.current;
    if (!el) return;
    el.classList.remove('in-view');

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('in-view');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('in-view');
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeTab]);

  const nodes = currentData?.nodes || [];
  const mobileCards = currentData?.mobileCards || [];

  return (
    <div className="diagram-wrap top-space bottom-space">
      <div className="header-section enterprise-heading-box">
        <h2 className="enterprise-title-main">{diagram.title}</h2>
        {diagram.hasTabs ? (
          <>
            <EnterpriseTabSwitcher
              activeTab={activeTab}
              onChange={setActiveTab}
              prefix="infra"
            />
            <p className="enterprise-description-text">{currentData?.subtitle}</p>
          </>
        ) : (
          <p className="enterprise-description-text">{currentData?.subtitle}</p>
        )}
      </div>

      <div className="diagram" ref={diagramRef}>
        <div
          style={{ display: 'contents' }}
          dangerouslySetInnerHTML={{ __html: scopedConnectorSvg }}
        />

        {nodes.map((node, idx) => (
          <Fragment key={node.textId || idx}>
            <div
              id={node.iconId || undefined}
              className={`icon-box ${node.iconClass || ''}`}
            >
              {node.lucide ? <BuiltForIcon name={node.lucide} /> : null}
            </div>
            <div
              id={node.textId || undefined}
              className={`feature-text ${node.textClass || ''}`}
            >
              <h6>{node.title}</h6>
              <p>{node.desc}</p>
            </div>
          </Fragment>
        ))}
      </div>

      <div className="mobile-list">
        {mobileCards.map((card, idx) => (
          <div className="mobile-card" key={idx}>
            <div className={`icon-box ${card.iconClass || ''}`}>
              {card.lucide ? <BuiltForIcon name={card.lucide} /> : null}
            </div>
            <div className="feature-text">
              <h6>{card.title}</h6>
              <p>{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
