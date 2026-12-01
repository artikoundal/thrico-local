import React from 'react';

const cultureItems = [
  {
    iconClass: 'compounding-sec-icon-context',
    title: 'Context',
    desc: 'Personalise every member journey through profiles, data, rewards, and belonging',
    iconBg: '#eef4ff',
    iconColor: '#2563eb',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="10" cy="7" r="4" />
        <path d="M10.3 15H2a8 8 0 0 0 8-8" />
        <path d="M21 15h-6" />
        <path d="M18 12v6" />
      </svg>
    ),
  },
  {
    iconClass: 'compounding-sec-icon-content',
    title: 'Content',
    desc: 'Share meaningful stories, updates, resources, and opportunities that inspire action',
    iconBg: '#ecfdf5',
    iconColor: '#16a34a',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
      </svg>
    ),
  },
  {
    iconClass: 'compounding-sec-icon-conversations',
    title: 'Conversations',
    desc: 'Enable real-time discussions that connect members, ideas, questions, and support',
    iconBg: '#f5f3ff',
    iconColor: '#7c3aed',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2z" />
        <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
      </svg>
    ),
  },
  {
    iconClass: 'compounding-sec-icon-collaborations',
    title: 'Collaborations',
    desc: 'Connect opportunities, jobs, mentors, and partners for collective growth',
    iconBg: '#fffbeb',
    iconColor: '#d97706',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m11 17 2 2a1 1 0 0 0 1.4 0l4.3-4.3a1 1 0 0 0 0-1.4L15 9.6" />
        <path d="m13 15-4-4a1 1 0 0 0-1.4 0L3.3 15.3a1 1 0 0 0 0 1.4l2 2a1 1 0 0 0 1.4 0L10.7 15" />
        <path d="m7 7 2-2a1 1 0 0 1 1.4 0l3.9 3.9" />
        <path d="m17 7 2 2a1 1 0 0 1 0 1.4l-1.7 1.7" />
      </svg>
    ),
  },
  {
    iconClass: 'compounding-sec-icon-communities',
    title: 'Communities',
    desc: 'Bring people together around shared interests, goals, experiences, and identities',
    iconBg: '#eff6ff',
    iconColor: '#3b82f6',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 21a8 8 0 0 0-16 0" />
        <circle cx="10" cy="8" r="5" />
        <path d="M22 20c0-3.37-2-6.5-5-7.5" />
        <path d="M16 3.13a5 5 0 0 1 0 9.75" />
      </svg>
    ),
  },
  {
    iconClass: 'compounding-sec-icon-commerce',
    title: 'Commerce',
    desc: 'Turn community engagement into accessible products, services, offers, and value',
    iconBg: '#f0f9ff',
    iconColor: '#0284c7',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    iconClass: 'compounding-sec-icon-coins',
    title: 'Coins',
    desc: 'Reward participation with coins that recognise contribution and unlock value',
    iconBg: '#eef2ff',
    iconColor: '#4f46e5',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
        <path d="M11 8v6" />
        <path d="M8 11h6" />
      </svg>
    ),
  },
  {
    iconClass: 'compounding-sec-icon-confidentiality',
    title: 'Confidentiality',
    desc: 'Protect member information with privacy controls, permissions, and secure access',
    iconBg: '#fff7ed',
    iconColor: '#ea580c',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    iconClass: 'compounding-sec-icon-care',
    title: 'Care Console',
    desc: 'Manage safety, moderation, privacy, support, and community operations centrally',
    isNinth: true,
    iconBg: '#ecfdf5',
    iconColor: '#10b981',
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </svg>
    ),
  },
];

export default function CommunityCulture() {
  return (
    <section className="community-culture-section py-5" id="community-culture">
      <div className="container">
        <div className="compounding-sec-header text-center mx-auto mb-4">
          <div className="enterprise-heading-box text-center mx-auto">
            <h2 className="enterprise-title-main text-center">
              Build a <span style={{ color: '#8f8f8f' }}>Thriving Community Culture</span>
            </h2>
            <p className="enterprise-description-text text-center mx-auto" style={{ maxWidth: '720px' }}>
              Build a culture where every connection fuels participation, every contribution creates value, and
              growth compounds.
            </p>
          </div>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
          {cultureItems.map((item, idx) => (
            <div key={idx} className="col">
              <div className="compounding-sec-grid-item h-100 m-0">
                <div
                  className={`compounding-sec-icon ${item.iconClass}`}
                  style={{ backgroundColor: item.iconBg }}
                >
                  {item.svg}
                </div>
                <div className="icon-content">
                  <h3 className="loop-icon-heading">{item.title}</h3>
                  <p className="m-0">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
