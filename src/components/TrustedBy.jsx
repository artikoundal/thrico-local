import React from 'react';

export default function TrustedBy() {
  const baseLogos = [
    { name: "Vertemate", src: "https://thrico.com/wp-content/uploads/2026/09/Vertemate1.svg" },
    { name: "Thrico Social", src: "https://thrico.com/wp-content/uploads/2026/09/Thrico-social.svg" }
  ];

  // Repeat base logos to ensure full coverage on any screen size
  const trackLogos = [
    ...baseLogos,
    ...baseLogos,
    ...baseLogos,
    ...baseLogos
  ];

  return (
    <section className="trusted-by-section" id="partners">
      <div className="container">
        <div className="enterprise-heading-box">
          <h2 className="enterprise-title-main">Trusted By</h2>
        </div>
        <div className="marquee-container">
          <div className="marquee-content">
            {trackLogos.map((logo, index) => (
              <img 
                key={`track-1-${index}`} 
                src={logo.src} 
                alt={logo.name} 
                loading="lazy"
              />
            ))}
          </div>
          <div className="marquee-content" aria-hidden="true">
            {trackLogos.map((logo, index) => (
              <img 
                key={`track-2-${index}`} 
                src={logo.src} 
                alt={logo.name} 
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
