'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import '../styles/contact-page.css';

const CONTACT_API_URL = 'https://7oxm334tyd.execute-api.ap-south-1.amazonaws.com/prod/contact';
const RECAPTCHA_SITE_KEY = '6LdUErstAAAAALIUZ5yywRze9ibZQ8SJv4sAl6w9';
const CALENDLY_URL = 'https://calendly.com/deepakrai/thrico-demo?embed_domain=thrico.com&embed_type=Inline';

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    message: '',
    privacyAccepted: false,
    website: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const recaptchaRef = useRef(null);
  const recaptchaWidgetId = useRef(null);
  const calendlyRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    const renderRecaptcha = () => {
      if (cancelled || !recaptchaRef.current) return;
      if (
        window.grecaptcha &&
        typeof window.grecaptcha.render === 'function' &&
        recaptchaWidgetId.current === null &&
        recaptchaRef.current.childElementCount === 0
      ) {
        try {
          recaptchaWidgetId.current = window.grecaptcha.render(recaptchaRef.current, {
            sitekey: RECAPTCHA_SITE_KEY,
          });
        } catch {
          // Ignore duplicate render attempts during fast remounts
        }
      }
    };

    window.onThricoRecaptchaLoad = () => {
      renderRecaptcha();
    };

    if (window.grecaptcha && typeof window.grecaptcha.render === 'function') {
      renderRecaptcha();
    } else if (!document.getElementById('thrico-recaptcha-script')) {
      const script = document.createElement('script');
      script.id = 'thrico-recaptcha-script';
      script.src = 'https://www.google.com/recaptcha/api.js?onload=onThricoRecaptchaLoad&render=explicit';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }

    let calScript = document.getElementById('thrico-calendly-script') as HTMLScriptElement | null;
    const initCalendly = () => {
      if (cancelled || !calendlyRef.current) return;
      if (window.Calendly && typeof window.Calendly.initInlineWidget === 'function') {
        calendlyRef.current.innerHTML = '';
        window.Calendly.initInlineWidget({
          url: CALENDLY_URL,
          parentElement: calendlyRef.current,
        });
      }
    };

    if (window.Calendly && typeof window.Calendly.initInlineWidget === 'function') {
      initCalendly();
    } else {
      if (!calScript) {
        calScript = document.createElement('script');
        calScript.id = 'thrico-calendly-script';
        calScript.src = 'https://assets.calendly.com/assets/external/widget.js';
        calScript.async = true;
        document.body.appendChild(calScript);
      }
      calScript.addEventListener('load', initCalendly);
    }

    return () => {
      cancelled = true;
      recaptchaWidgetId.current = null;
      if (calScript) {
        calScript.removeEventListener('load', initCalendly);
      }
    };
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const resetRecaptcha = () => {
    if (window.grecaptcha && recaptchaWidgetId.current !== null) {
      try {
        window.grecaptcha.reset(recaptchaWidgetId.current);
      } catch {
        // Ignore reset failures if widget isn't active
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });

    const payload: Record<string, any> = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      category: formData.category,
      message: formData.message.trim(),
      privacyAccepted: Boolean(formData.privacyAccepted),
      website: formData.website,
      source: window.location.href,
    };

    if (!payload.name || !payload.email || !payload.phone || !payload.category || !payload.message) {
      setStatus({ type: 'error', text: 'Please fill in all required fields.' });
      return;
    }

    if (!payload.privacyAccepted) {
      setStatus({ type: 'error', text: 'Please accept the privacy policy.' });
      return;
    }

    const recaptchaToken =
      window.grecaptcha && recaptchaWidgetId.current !== null
        ? window.grecaptcha.getResponse(recaptchaWidgetId.current)
        : '';

    if (!recaptchaToken) {
      setStatus({ type: 'error', text: 'Please verify that you are not a robot.' });
      return;
    }
    payload.recaptchaToken = recaptchaToken;

    setSubmitting(true);

    try {
      const res = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setFormData({
          name: '',
          email: '',
          phone: '',
          category: '',
          message: '',
          privacyAccepted: false,
          website: '',
        });
        resetRecaptcha();
        setStatus({
          type: 'success',
          text: 'Thank you for contacting Thrico. Our team will be in touch with you shortly.',
        });
      } else if (res.status === 400) {
        resetRecaptcha();
        setStatus({
          type: 'error',
          text: 'Please check: ' + (data.details || []).join(', '),
        });
      } else if (res.status === 429) {
        resetRecaptcha();
        const mins = Math.ceil((data.retryAfterSeconds || 600) / 60);
        setStatus({
          type: 'error',
          text: `Too many attempts. Please try again in ${mins} minute(s).`,
        });
      } else {
        resetRecaptcha();
        setStatus({
          type: 'error',
          text: "Sorry, we couldn't send your message. Please try again shortly.",
        });
      }
    } catch {
      resetRecaptcha();
      setStatus({
        type: 'error',
        text: 'Network error. Please check your connection and try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-page-root">
      <section id="hero" className="solution-hero top-space border-0 pb-3">
        <div className="solution-hero-content">
          <h1 className="hero-title">Let’s Build a Thriving Community Together</h1>
          <p className="hero-subtitle">
            Have a question, exploring Thrico for your organization, or ready to see the platform in action? Our team is
            here to help you find the right solution.
          </p>
        </div>
      </section>

      <section className="contact-section-wrapper">
        <div className="contact-container">
          {/* Top 3 Columns: Get In Touch Quick Cards */}
          <div className="contact-top-grid">
            <a href="tel:+919175100108" className="contact-quick-card">
              <div className="contact-icon-badge">
                <Phone size={22} />
              </div>
              <div className="contact-quick-content">
                <span className="contact-quick-label">Phone</span>
                <span className="contact-quick-val">+91 91751 00108</span>
              </div>
            </a>

            <a
              href="https://wa.me/919175100108"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-quick-card"
            >
              <div className="contact-icon-badge">
                <MessageCircle size={22} />
              </div>
              <div className="contact-quick-content">
                <span className="contact-quick-label">WhatsApp</span>
                <span className="contact-quick-val">Chat on WhatsApp</span>
              </div>
            </a>

            <a href="mailto:connect@thrico.com" className="contact-quick-card">
              <div className="contact-icon-badge">
                <Mail size={22} />
              </div>
              <div className="contact-quick-content">
                <span className="contact-quick-label">Email</span>
                <span className="contact-quick-val">connect@thrico.com</span>
              </div>
            </a>
          </div>

          <div className="contact-grid">
            {/* Left Card: Contact Form */}
            <div className="contact-card contact-form-card">
              <h2 className="contact-card-title">
                Contact <span className="title-gray">Us</span>
              </h2>

              <form id="contact-form" className="contact-form-inner" onSubmit={handleSubmit} noValidate>
                <div className="contact-form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-name">
                      Full name <span className="required-star">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      maxLength={100}
                      required
                      autoComplete="name"
                      className="form-control"
                      placeholder="Full name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-email">
                      Email <span className="required-star">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      maxLength={254}
                      required
                      autoComplete="email"
                      className="form-control"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-phone">
                      Phone <span className="required-star">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      maxLength={30}
                      required
                      autoComplete="tel"
                      className="form-control"
                      placeholder="Phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-category">
                      You are a/an <span className="required-star">*</span>
                    </label>
                    <select
                      id="contact-category"
                      name="category"
                      required
                      className="form-select"
                      value={formData.category}
                      onChange={handleChange}
                    >
                      <option value="" disabled>
                        Select one
                      </option>
                      <option value="D2C Brand">D2C Brand</option>
                      <option value="Enterprise">Enterprise</option>
                      <option value="Association">Association</option>
                      <option value="Academia">Academia</option>
                      <option value="Creator">Creator</option>
                      <option value="Community Builder">Community Builder</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="form-group full-width">
                    <label className="form-label" htmlFor="contact-message">
                      Tell us more <span className="required-star">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      maxLength={5000}
                      required
                      className="form-control"
                      placeholder="Tell us more"
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group terms-wrap full-width">
                    <label className="checkbox">
                      <input
                        name="privacyAccepted"
                        type="checkbox"
                        required
                        checked={formData.privacyAccepted}
                        onChange={handleChange}
                      />
                      <span>
                        I agree to the{' '}
                        <a href="https://thrico.com/privacy-policy/" target="_blank" rel="noopener noreferrer">
                          privacy policy
                        </a>{' '}
                        <span className="required-star">*</span>
                      </span>
                    </label>
                  </div>

                  {/* Spam trap */}
                  <div className="hp" aria-hidden="true">
                    <label>
                      Website{' '}
                      <input
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.website}
                        onChange={handleChange}
                      />
                    </label>
                  </div>

                  {/* Google reCAPTCHA v2 */}
                  <div className="form-group recaptcha-group full-width">
                    <div ref={recaptchaRef} />
                  </div>

                  <div className="submit-wrap full-width">
                    <button type="submit" className="btn-submit" disabled={submitting}>
                      {submitting ? 'Submitting…' : 'Submit'}
                    </button>
                  </div>

                  <p
                    id="contact-status"
                    className={`full-width ${status.type ? `contact-status-${status.type}` : ''}`}
                    role="status"
                    aria-live="polite"
                  >
                    {status.text}
                  </p>
                </div>
              </form>
            </div>

            {/* Right Card: Book A Demo (Calendly Widget) */}
            <div className="contact-card contact-demo-card">
              <h2 className="contact-card-title text-center">
                Book A <span className="title-gray">Demo</span>
              </h2>

              <div
                ref={calendlyRef}
                className="calendly-inline-widget"
                data-url={CALENDLY_URL}
                style={{ minWidth: '320px', height: '700px' }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
