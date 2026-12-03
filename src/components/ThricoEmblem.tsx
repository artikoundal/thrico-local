'use client';

import React from 'react';

export default function ThricoEmblem({ size = 40, className = '', asGroup = false }) {
  const rays = [
    { angle: -90, color: '#1d4ed8' },
    { angle: -54, color: '#2563eb' },
    { angle: -18, color: '#3b82f6' },
    { angle: 18, color: '#60a5fa' },
    { angle: 54, color: '#ea580c' },
    { angle: 90, color: '#f97316' },
    { angle: 126, color: '#ef4444' },
    { angle: 162, color: '#f97316' },
    { angle: 198, color: '#3b82f6' },
    { angle: 234, color: '#1d4ed8' },
  ];

  const inner = rays.map((ray, idx) => (
    <g key={idx} transform={`rotate(${ray.angle} 32 32)`}>
      <path d="M29.2 15 L34.8 15 L33.1 27 L30.9 27 Z" fill={ray.color} />
      <circle cx="32" cy="10.2" r="2.7" fill={ray.color} />
    </g>
  ));

  if (asGroup) {
    const scale = size / 64;
    return <g transform={`scale(${scale})`}>{inner}</g>;
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-label="Thrico"
    >
      {inner}
    </svg>
  );
}

