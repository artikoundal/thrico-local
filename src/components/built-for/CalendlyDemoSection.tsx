'use client';

import { useEffect, useRef } from 'react';

const CALENDLY_SCRIPT_ID = 'thrico-calendly-script';
const CALENDLY_SCRIPT_SRC = 'https://assets.calendly.com/assets/external/widget.js';

/**
 * Inline Calendly Book A Demo embed widget with safe SPA re-initialization on mount.
 */
export default function CalendlyDemoSection({
  title = 'Book A Demo',
  url = 'https://calendly.com/deepakrai/thrico-demo?embed_domain=thrico.com&embed_type=Inline',
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const initWidget = () => {
      if (window.Calendly && containerRef.current) {
        containerRef.current.innerHTML = '';
        window.Calendly.initInlineWidget({
          url,
          parentElement: containerRef.current,
        });
      }
    };

    if (window.Calendly) {
      initWidget();
      return;
    }

    let script = document.getElementById(CALENDLY_SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = CALENDLY_SCRIPT_ID;
      script.src = CALENDLY_SCRIPT_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener('load', initWidget);
    return () => {
      script?.removeEventListener('load', initWidget);
    };
  }, [url]);

  return (
    <section id="built-for-demo" className="top-space">
      <div className="enterprise-heading-box m-0 p-0">
        <h2 className="enterprise-title-main">{title}</h2>
      </div>
      <div
        ref={containerRef}
        className="calendly-inline-widget"
        data-url={url}
        style={{ minWidth: '320px', height: '700px' }}
      />
    </section>
  );
}

