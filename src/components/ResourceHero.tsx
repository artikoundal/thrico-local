'use client';

import React from 'react';

export default function ResourceHero({
  title,
  subtitle,
  bottomSpace = true,
  children,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  bottomSpace?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section id="hero" className={`solution-hero top-space ${bottomSpace ? 'bottom-space' : ''}`}>
      <div className="solution-hero-content">
        <h1 className="hero-title">{title}</h1>
        {subtitle && <p className="hero-subtitle">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}

