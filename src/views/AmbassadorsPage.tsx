'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ResourceHero from '../components/ResourceHero';
import '../styles/resources-shared.css';
import '../styles/ambassadors-page.css';

const SOCIAL_HANDLE_OPTIONS = ['Facebook', 'Instagram', 'YouTube', 'LinkedIn', 'Twitter/X'];
const COUNTRY_OPTIONS = [
  'India',
  'United States',
  'United Arab Emirates',
  'United Kingdom',
  'Canada',
  'Australia',
  'Singapore',
  'Germany',
  'France',
  'Other',
];

const BENEFIT_CARDS = [
  {
    id: 1,
    icon: 'https://thrico.com/wp-content/uploads/2026/09/build-career-icon.svg',
    alt: 'build-career-icon',
    lines: ['Build a Career', 'That Stands', 'Out'],
  },
  {
    id: 2,
    icon: 'https://thrico.com/wp-content/uploads/2026/09/gain-exclusive-icon.svg',
    alt: 'gain-exclusive-icon',
    lines: ['Gain Exclusive', 'Industry', 'Exposure &', 'Insights'],
  },
  {
    id: 3,
    icon: 'https://thrico.com/wp-content/uploads/2026/09/expand-icon.svg',
    alt: 'expand-icon',
    lines: ['Expand Your', 'Professional', 'Network', 'Nationwide'],
  },
  {
    id: 4,
    icon: 'https://thrico.com/wp-content/uploads/2026/09/earn-icon.svg',
    alt: 'earn-icon',
    lines: ['Earn', 'Recognition,', 'Rewards &', 'Certificates'],
  },
  {
    id: 5,
    icon: 'https://thrico.com/wp-content/uploads/2026/09/unlock-exclusive-icon.svg',
    alt: 'unlock-exclusive-icon',
    lines: ['Unlock Exclusive', 'Internships &', 'Career', 'Opportunities'],
  },
  {
    id: 6,
    icon: 'https://thrico.com/wp-content/uploads/2026/09/become-icon.svg',
    alt: 'become-icon',
    lines: ['Become a', 'Recognized', 'Campus', 'Leadership', 'Voice'],
  },
];

const INITIAL_SOCIALS = Array.from({ length: 5 }, () => ({ platform: '', url: '' }));

export default function AmbassadorsPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    college: '',
    country: 'India',
    state: '',
    city: '',
    comment: '',
    ageAgree: false,
  });
  const [socials, setSocials] = useState(INITIAL_SOCIALS);
  const [errors, setErrors] = useState<Record<string, any>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSocialChange = (idx, key, val) => {
    setSocials((prev) => {
      const next = prev.map((row, i) => (i === idx ? { ...row, [key]: val } : row));
      // Clear downstream empty chain rows just like live script
      for (let i = 1; i < next.length; i++) {
        const prevFilled = next[i - 1].platform !== '' && next[i - 1].url.trim() !== '';
        if (!prevFilled) {
          for (let j = i; j < next.length; j++) {
            next[j] = { platform: '', url: '' };
          }
          break;
        }
      }
      return next;
    });
  };

  const isRowVisible = (idx) => {
    if (idx === 0) return true;
    const prev = socials[idx - 1];
    return prev.platform !== '' && prev.url.trim() !== '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Valid email is required.';
    }
    if (!formData.phone.trim()) nextErrors.phone = 'Phone number is required.';
    if (!formData.dob) nextErrors.dob = 'Date of birth is required.';
    if (!formData.gender) nextErrors.gender = 'Please select a gender.';
    if (!formData.college.trim()) nextErrors.college = 'College name is required.';
    if (!formData.ageAgree) nextErrors.ageAgree = 'Please confirm age (18+) and agree to the policies.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const scrollToForm = (e) => {
    e.preventDefault();
    const el = document.getElementById('campus-ambassador');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="resources-page-root ambassadors-page-root">
      <ResourceHero
        title={'Be the face \nof your campus'}
        subtitle="Become a Gen Z product leader – all while you study."
        bottomSpace={false}
      >
        <div className="d-flex flex-column flex-md-row justify-content-center align-items-center gap-3 mt-4">
          <a href="#campus-ambassador" className="white-btn" onClick={scrollToForm}>
            Become Thrico Campus Ambassador
          </a>
        </div>
      </ResourceHero>

      <div className="bottom-space">
        {/* Hero Visual Collage */}
        <section className="ambassador-hero">
          <div className="smily-girl-wrapper">
            <img
              src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/06161521/smily-girl.png"
              alt="Smily Girl Campus Ambassador"
              className="smily-girl-img"
            />
          </div>
        </section>

        {/* Human Connections */}
        <section className="section-human-connections top-space bottom-space">
          <div className="heading-wrap">
            <div className="human-connections-header-group">
              <div className="enterprise-heading-box">
                <h2 className="enterprise-title-main">Human Connections</h2>
                <p className="enterprise-description-text">
                  Build communities that connect, engage, reward, and grow - powered by one intelligent platform.
                </p>
              </div>
            </div>
          </div>

          <div className="connection-section-wrapper">
            <div className="animated-pills-wrapper">
              {[
                {
                  src: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22104732/student06.webp',
                  alt: 'Campus Member',
                },
                {
                  src: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22104815/student05.webp',
                  alt: 'Campus Member',
                },
                {
                  src: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22104856/student04.webp',
                  alt: 'Campus Ambassador Leader',
                },
                {
                  src: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22104943/student03.webp',
                  alt: 'Campus Member',
                },
                {
                  src: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22105008/student02.webp',
                  alt: 'Campus Member',
                },
                {
                  src: 'https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22105033/student01.webp',
                  alt: 'Campus Ambassador',
                },
              ].map((pill, idx) => (
                <div key={idx} className="pill-card-animated">
                  <img src={pill.src} alt={pill.alt} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What Do You Get? */}
        <section className="section-what-you-get">
          <div className="enterprise-heading-box">
            <h2 className="enterprise-title-main">What Do You Get?</h2>
          </div>

          <div className="intersect-img-wrapper">
            <img
              src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/06161518/Intersect.png"
              alt="What Do You Get Campus Collage"
              className="intersect-img"
            />
          </div>

          <div className="benefit-cards-container">
            {BENEFIT_CARDS.map((card) => (
              <div key={card.id} className={`benefit-card benefit-card-${card.id}`}>
                <div className="benefit-card-icon">
                  <img src={card.icon} alt={card.alt} />
                </div>
                <div className="benefit-card-title">
                  {card.lines.map((line, i) => (
                    <React.Fragment key={line}>
                      {line}
                      {i < card.lines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}

            <div className="curly-loop-swoosh-wrapper">
              <svg className="curly-loop-swoosh-svg" viewBox="0 0 280 150" fill="none" aria-hidden="true">
                <path
                  d="M 10 30 C 70 15, 120 10, 175 35 C 240 65, 255 125, 190 135 C 135 145, 145 75, 205 65 C 265 55, 280 110, 215 138 C 170 158, 250 145, 275 140"
                  stroke="url(#curlyLoopGradient)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                />
                <defs>
                  <linearGradient id="curlyLoopGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="40%" stopColor="#7C3AED" />
                    <stop offset="80%" stopColor="#F97316" />
                    <stop offset="100%" stopColor="#EF4444" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </section>

        {/* How Does It Work */}
        <section className="section-how-it-works">
          <div className="how-it-works-header-container">
            <div className="how-it-works-text-group">
              <div className="enterprise-heading-box">
                <h2 className="enterprise-title-main">How does It Work</h2>
              </div>
            </div>
          </div>

          <div className="trapezoid-cards-stack">
            <div className="trapezoid-card card-1">
              <div className="trapezoid-card-content">
                <div className="card-icon-wrapper">
                  <svg width="80" height="65" viewBox="0 0 80 65" fill="none" aria-hidden="true">
                    <circle cx="24" cy="6" r="3" fill="#FF5500" />
                    <path d="M 12 14 Q 15 11 18 14 T 24 14" stroke="#FF3300" strokeWidth="2" fill="none" />
                    <path d="M 68 30 Q 71 27 74 30" stroke="#FF5500" strokeWidth="2" fill="none" />
                    <rect x="22" y="12" width="34" height="18" rx="3" fill="#FF5500" />
                    <rect x="26" y="16" width="26" height="4" rx="1" fill="#FF8833" />
                    <rect x="14" y="22" width="52" height="34" rx="7" fill="#0066FF" />
                    <text x="26" y="45" fontFamily="sans-serif" fontWeight="900" fontSize="16" fill="#FFFFFF">
                      $
                    </text>
                    <path d="M 52 32 H 66 C 68 32 70 34 70 36 V 42 C 70 44 68 46 66 46 H 52 Z" fill="#FF5500" />
                    <circle cx="62" cy="39" r="2.5" fill="#FFFFFF" />
                  </svg>
                </div>
                <div className="card-title-text">Get Rewarded</div>
              </div>
            </div>

            <div className="trapezoid-card card-2">
              <div className="trapezoid-card-content">
                <div className="card-icon-wrapper">
                  <svg width="80" height="65" viewBox="0 0 80 65" fill="none" aria-hidden="true">
                    <path
                      d="M 28 20 C 14 4, 38 4, 40 20"
                      stroke="#0066FF"
                      strokeWidth="4.5"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 52 20 C 66 4, 42 4, 40 20"
                      stroke="#0066FF"
                      strokeWidth="4.5"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <circle cx="40" cy="20" r="4" fill="#0066FF" />
                    <rect x="16" y="20" width="48" height="38" rx="6" stroke="#FF4D00" strokeWidth="4.5" fill="#FFFFFF" />
                    <rect x="37" y="20" width="6" height="38" fill="#FF4D00" />
                  </svg>
                </div>
                <div className="card-title-text">Earn Points</div>
              </div>
            </div>

            <div className="trapezoid-card card-3">
              <div className="trapezoid-card-content">
                <div className="card-icon-wrapper">
                  <img
                    src="https://thrico.com/wp-content/uploads/2026/07/Thrico_App_Icon_Color.svg"
                    alt="Refer your friends"
                  />
                </div>
                <div className="card-title-text">Refer your friends</div>
              </div>
            </div>

            <div className="trapezoid-card card-4">
              <div className="trapezoid-card-content">
                <div className="card-icon-wrapper">
                  <svg width="80" height="65" viewBox="0 0 80 65" fill="none" aria-hidden="true">
                    <rect x="26" y="8" width="28" height="48" rx="6" stroke="#0066FF" strokeWidth="4.5" fill="#FFFFFF" />
                    <rect x="34" y="14" width="12" height="3" rx="1.5" fill="#0066FF" />
                    <rect x="34" y="48" width="12" height="3" rx="1.5" fill="#0066FF" />
                  </svg>
                </div>
                <div className="card-title-text">Download Thrico App</div>
              </div>
            </div>
          </div>
        </section>

        {/* Who Can Apply? */}
        <section className="section-who-can-apply top-space bottom-space">
          <div className="who-can-apply-header-container">
            <div className="who-can-apply-text-group">
              <div className="enterprise-heading-box">
                <h2 className="enterprise-title-main">Who Can Apply?</h2>
                <p className="enterprise-description-text">Anyone who meets the below criteria:</p>
              </div>
            </div>
          </div>

          <div className="criteria-pills-container">
            <div className="criteria-photo-circle">
              <img
                src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/06161521/smily-girl.png"
                alt="Student Member"
              />
            </div>
            <div className="criteria-photo-arch-left">
              <img
                src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/06161515/ambassador_portrait.jpg"
                alt="Student Writing"
              />
            </div>
            <div className="criteria-photo-arch-right">
              <img
                src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/06161514/ambassador_lawn.jpg"
                alt="Campus Lawn Group"
              />
            </div>

            <div className="criteria-pill-card pill-green-card">
              <span>Minimum 18 years of age</span>
            </div>
            <div className="criteria-pill-card pill-purple-card">
              <span>
                Strong written and verbal communication skills in English, Hindi or regional languages
              </span>
            </div>
            <div className="criteria-pill-card pill-blue-card">
              <span>
                Graduate and post-graduate students, currently pursuing their degrees in India
              </span>
            </div>
          </div>
        </section>

        {/* Campus Ambassador Application Form */}
        <section className="top-space" id="campus-ambassador">
          <div className="features-container">
            <div className="enterprise-heading-box">
              <h2 className="enterprise-title-main">Be a Thrico Campus Ambassador</h2>
              <p className="enterprise-description-text">
                Fill in your details to unlock exciting rewards, internships, and networking opportunities.
              </p>
            </div>

            <div className="thr-form-wrap campus-form">
              <form noValidate onSubmit={handleSubmit}>
                <div className="thr-row">
                  <div className="thr-col">
                    <label htmlFor="amb-full-name">Full Name</label>
                    <input
                      id="amb-full-name"
                      type="text"
                      placeholder="Enter name"
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    />
                    {errors.fullName && <span className="wpcf7-not-valid-tip">{errors.fullName}</span>}
                  </div>
                  <div className="thr-col">
                    <label htmlFor="amb-email">Email</label>
                    <input
                      id="amb-email"
                      type="email"
                      placeholder="Enter email"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                    />
                    {errors.email && <span className="wpcf7-not-valid-tip">{errors.email}</span>}
                  </div>
                  <div className="thr-col">
                    <label htmlFor="amb-phone">Phone</label>
                    <input
                      id="amb-phone"
                      type="tel"
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                    />
                    {errors.phone && <span className="wpcf7-not-valid-tip">{errors.phone}</span>}
                  </div>
                </div>

                <div className="thr-row">
                  <div className="thr-col">
                    <label htmlFor="amb-dob">
                      Date of Birth <span>(18 years of age required)</span>
                    </label>
                    <input
                      id="amb-dob"
                      type="date"
                      value={formData.dob}
                      onChange={(e) => handleFieldChange('dob', e.target.value)}
                    />
                    {errors.dob && <span className="wpcf7-not-valid-tip">{errors.dob}</span>}
                  </div>
                  <div className="thr-col">
                    <label htmlFor="amb-gender">Gender</label>
                    <select
                      id="amb-gender"
                      value={formData.gender}
                      onChange={(e) => handleFieldChange('gender', e.target.value)}
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.gender && <span className="wpcf7-not-valid-tip">{errors.gender}</span>}
                  </div>
                  <div className="thr-col">
                    <label htmlFor="amb-college">College</label>
                    <input
                      id="amb-college"
                      type="text"
                      placeholder="College"
                      value={formData.college}
                      onChange={(e) => handleFieldChange('college', e.target.value)}
                    />
                    {errors.college && <span className="wpcf7-not-valid-tip">{errors.college}</span>}
                  </div>
                </div>

                <div className="thr-row">
                  <div className="thr-col">
                    <label htmlFor="amb-country">Country</label>
                    <select
                      id="amb-country"
                      value={formData.country}
                      onChange={(e) => handleFieldChange('country', e.target.value)}
                    >
                      {COUNTRY_OPTIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="thr-col">
                    <label htmlFor="amb-state">State</label>
                    <input
                      id="amb-state"
                      type="text"
                      placeholder="Enter state"
                      value={formData.state}
                      onChange={(e) => handleFieldChange('state', e.target.value)}
                    />
                  </div>
                  <div className="thr-col">
                    <label htmlFor="amb-city">City</label>
                    <input
                      id="amb-city"
                      type="text"
                      placeholder="Enter city"
                      value={formData.city}
                      onChange={(e) => handleFieldChange('city', e.target.value)}
                    />
                  </div>
                </div>

                <div className="thr-field">
                  <label htmlFor="amb-comment">Comment:</label>
                  <p className="comment-text">
                    Why should I be chosen for the Thrico Campus Ambassador Program (200 words max)
                  </p>
                  <textarea
                    id="amb-comment"
                    rows={4}
                    maxLength={2000}
                    placeholder="Enter here"
                    value={formData.comment}
                    onChange={(e) => handleFieldChange('comment', e.target.value)}
                  />
                </div>

                <div className="thr-social">
                  <label>Social media handles</label>
                  {socials.map((row, idx) =>
                    isRowVisible(idx) ? (
                      <div key={idx} className={`thr-social-row social-row-${idx + 1}`}>
                        <select
                          aria-label={`Social handle ${idx + 1}`}
                          value={row.platform}
                          onChange={(e) => handleSocialChange(idx, 'platform', e.target.value)}
                        >
                          <option value="">Select Handle</option>
                          {SOCIAL_HANDLE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <input
                          type="url"
                          className="social-link"
                          placeholder="Paste link here"
                          value={row.url}
                          onChange={(e) => handleSocialChange(idx, 'url', e.target.value)}
                        />
                      </div>
                    ) : null
                  )}
                </div>

                <div className="thr-check">
                  <label>
                    <input
                      type="checkbox"
                      checked={formData.ageAgree}
                      onChange={(e) => handleFieldChange('ageAgree', e.target.checked)}
                    />{' '}
                    <span className="wpcf7-list-item-label">
                      I am above 18 years of age and agree to the{' '}
                      <a href="https://thrico.com/privacy-policy/" target="_blank" rel="noopener noreferrer">
                        Privacy Policy
                      </a>{' '}
                      and{' '}
                      <a href="https://thrico.com/terms-of-use/" target="_blank" rel="noopener noreferrer">
                        Terms of Use
                      </a>{' '}
                      by submitting this application.
                    </span>
                  </label>
                  {errors.ageAgree && <span className="wpcf7-not-valid-tip">{errors.ageAgree}</span>}
                </div>

                <div className="read-more contact-btn-sec">
                  <button type="submit">
                    <span>Send message</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </div>

                {submitted && (
                  <div className="ambassador-success-box" role="status">
                    Thank you for applying to the Thrico Campus Ambassador Program! Our team has received your
                    details and will reach out soon.
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

