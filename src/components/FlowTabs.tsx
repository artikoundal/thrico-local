'use client';

import React, { useEffect, useRef } from 'react';
import { flowTabsHtml } from './flowTabsHtml';

export default function FlowTabs() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let timerId = null;

    // Always mount fresh HTML so React StrictMode & route changes never double-mutate the same DOM
    container.innerHTML = flowTabsHtml;

    let attempts = 0;
    const maxAttempts = 50;

    const checkAndInit = () => {
      if (cancelled || !containerRef.current) return;
      attempts++;
      const section = containerRef.current.querySelector('[data-module="rotate"]');

      if (typeof window !== 'undefined' && typeof window.initThriveModules === 'function') {
        if (section && !section._moduleInitialized) {
          window.initThriveModules();
        }
        return;
      }

      if (attempts < maxAttempts) {
        timerId = setTimeout(checkAndInit, 80);
      }
    };

    checkAndInit();

    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
      if (typeof window !== 'undefined' && typeof window.cleanupThriveModules === 'function') {
        window.cleanupThriveModules();
      }
      container.innerHTML = '';
    };
  }, []);

  return <div ref={containerRef} className="flow-tabs-root" />;
}
