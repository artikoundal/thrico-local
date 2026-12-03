'use client';

import React from 'react';

const BASE_LOGOS = [
  { name: 'Vertemate', src: 'https://thrico.com/wp-content/uploads/2026/09/Vertemate1.svg' },
  { name: 'Thrico Social', src: 'https://thrico.com/wp-content/uploads/2026/09/Thrico-social.svg' },
  {
    name: 'HDFC Bank',
    src: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/11/20050101/HDFC_Bank_Logo-scaled.png',
  },
];

const TRACK_LOGOS = [...BASE_LOGOS, ...BASE_LOGOS];

export default function TrustedBy() {
  return (
    <section className="trusted-by-section bottom-space" id="partners">
      <div className="container">
        <div className="enterprise-heading-box">
          <h6 className="text-uppercase pb-0 mb-0">Trusted By</h6>
        </div>
        <div className="marquee-container">
          <div className="marquee-content">
            {TRACK_LOGOS.map((logo, index) => (
              <img
                key={`track-1-${index}`}
                src={logo.src}
                alt={logo.name}
                loading="lazy"
              />
            ))}
          </div>
          <div className="marquee-content" aria-hidden="true">
            {TRACK_LOGOS.map((logo, index) => (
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
