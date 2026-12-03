'use client';

import React, { useRef, useState } from 'react';
import { CAREERS_COUNTRIES } from '../data/careersCountries';
import '../styles/careers-page.css';

const POSITIONS = [
  'Business Development Manager',
  'Customer Success Manager',
  'UX Designer',
  'Product Manager',
];

const MAX_RESUME_BYTES = 2 * 1024 * 1024;
const ALLOWED_RESUME_EXTENSIONS = /\.(pdf|doc|docx)$/i;

export default function CareersPage() {
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    country: '',
    message: '',
    privacyAgree: false,
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState<Record<string, any>>({});
  const [submittedPosition, setSubmittedPosition] = useState('');

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setResumeFile(null);
      return;
    }
    if (!ALLOWED_RESUME_EXTENSIONS.test(file.name)) {
      setResumeFile(null);
      setErrors((prev) => ({ ...prev, resume: 'Only PDF, DOC, or DOCX files are allowed.' }));
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      setResumeFile(null);
      setErrors((prev) => ({ ...prev, resume: 'Resume file size must be 2MB or less.' }));
      return;
    }
    setResumeFile(file);
    if (errors.resume) {
      setErrors((prev) => ({ ...prev, resume: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) nextErrors.phone = 'Please enter your phone number.';
    if (!formData.position) nextErrors.position = 'Please select a position.';
    if (!resumeFile) nextErrors.resume = errors.resume || 'Please attach your resume (PDF or DOC, max 2MB).';
    if (!formData.privacyAgree) nextErrors.privacyAgree = 'Please agree to data storage and handling to apply.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedPosition('');
      return;
    }

    setErrors({});
    setSubmittedPosition(formData.position);
    setFormData({
      name: '',
      email: '',
      phone: '',
      position: '',
      country: '',
      message: '',
      privacyAgree: false,
    });
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="careers-page-root">
      {/* Hero Section */}
      <section id="hero" className="solution-hero top-space pb-3">
        <div className="solution-hero-content">
          <h1 className="hero-title">Join the Thrico team</h1>
          <p className="hero-subtitle">Help Build the Future of Thriving Communities</p>
        </div>
      </section>

      {/* Application Form Section */}
      <section className="career-values-section">
        <div className="career-form-sec">
          <form className="career-form" noValidate onSubmit={handleSubmit}>
            <div className="third">
              <input
                type="text"
                name="your-name"
                autoComplete="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
              />
              {errors.name && <span className="wpcf7-not-valid-tip">{errors.name}</span>}
            </div>

            <div className="third">
              <input
                type="email"
                name="your-email"
                autoComplete="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
              />
              {errors.email && <span className="wpcf7-not-valid-tip">{errors.email}</span>}
            </div>

            <div className="third">
              <input
                type="tel"
                name="your-phone"
                autoComplete="tel"
                placeholder="Your Phone"
                value={formData.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
              />
              {errors.phone && <span className="wpcf7-not-valid-tip">{errors.phone}</span>}
            </div>

            <div className="half">
              <select
                name="your-position"
                aria-label="Select Position"
                value={formData.position}
                onChange={(e) => handleFieldChange('position', e.target.value)}
              >
                <option value="">Select Position</option>
                {POSITIONS.map((pos) => (
                  <option key={pos} value={pos}>
                    {pos}
                  </option>
                ))}
              </select>
              {errors.position && <span className="wpcf7-not-valid-tip">{errors.position}</span>}
            </div>

            <div className="half">
              <select
                name="country"
                aria-label="Select Country"
                value={formData.country}
                onChange={(e) => handleFieldChange('country', e.target.value)}
              >
                <option value="">Select Country</option>
                {CAREERS_COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            <div className="full">
              <textarea
                name="your-message"
                rows={5}
                maxLength={2000}
                placeholder="Message"
                value={formData.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
              />
            </div>

            <div className="full">
              <input
                ref={fileInputRef}
                type="file"
                name="your-resume"
                accept=".pdf,.doc,.docx"
                aria-label="Attach your resume"
                onChange={handleFileChange}
              />
              <small>Attach your resume (Only PDF &amp; DOC, Max 2MB)</small>
              {errors.resume && <span className="wpcf7-not-valid-tip">{errors.resume}</span>}
            </div>

            <div className="full privacy-check">
              <label>
                <input
                  type="checkbox"
                  checked={formData.privacyAgree}
                  onChange={(e) => handleFieldChange('privacyAgree', e.target.checked)}
                />
                <span>
                  By using this form, you agree with the storage and handling of your data by this website.
                </span>
              </label>
              {errors.privacyAgree && <span className="wpcf7-not-valid-tip">{errors.privacyAgree}</span>}
            </div>

            <div className="full">
              <button type="submit" className="wpcf7-submit">
                Apply Now
              </button>
            </div>

            {submittedPosition && (
              <div className="career-status-success" role="status">
                Thank you for applying for the <strong>{submittedPosition}</strong> role! Our hiring team has
                received your application and will review it shortly.
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

