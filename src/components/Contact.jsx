import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
  Download,
} from 'lucide-react';
import { GitHubBrandIcon, LinkedInBrandIcon } from './TechIcons';
import { useReveal } from '../utils/useReveal';
import SpotlightCard from './SpotlightCard';

const CONTACT_INFO = {
  email: 'ankitmor1811@gmail.com',
  phone: '+91 9099213102',
  location: 'Junagadh, Gujarat, India',
  github: 'https://github.com/ankitmor96/',
  linkedin: 'https://www.linkedin.com/in/ankit-mor/',
};

const Contact = () => {
  const [sectionRef, isVisible] = useReveal(0.14);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(null);

  const handleCopy = (val, key) => {
    navigator.clipboard.writeText(val);
    setCopied(key);
    setTimeout(() => setCopied(null), 2200);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status) setStatus(null);
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const foundErrors = validate();
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      setStatus('error');
      return;
    }

    setErrors({});
    setStatus('success');

    const subjectLine = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const bodyText = encodeURIComponent(
      `Hi Ankit,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subjectLine}&body=${bodyText}`;
  };

  return (
    <section id="contact" ref={sectionRef} className="section-pad">
      <div className="container-xl">
        <div className={`section-head reveal-top ${isVisible ? 'visible' : ''}`}>
          <h2 className="section-title">
            Get in <span className="accent">Touch</span>
          </h2>
          <p className="section-subtitle">
            Looking for a dedicated MERN Stack Developer? Let&apos;s connect and build something great together.
          </p>
        </div>

        <SpotlightCard className={`contact-panel reveal-bottom ${isVisible ? 'visible' : ''}`} style={{ '--stagger-delay': '80ms' }}>
          <div className="contact-grid-2">
            {/* Left: Form */}
            <div>
              <h3 className="card-heading-row" style={{ marginBottom: '1.25rem' }}>
                <span>Send a Message</span>
              </h3>

              <form onSubmit={handleSubmit} noValidate className="contact-form-stack">
                <div>
                  <label htmlFor="contact-name" className="input-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`dark-input ${errors.name ? 'error' : ''}`}
                  />
                  {errors.name && <div className="field-error-msg">{errors.name}</div>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="input-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`dark-input ${errors.email ? 'error' : ''}`}
                  />
                  {errors.email && <div className="field-error-msg">{errors.email}</div>}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="input-label">
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Role / Project Inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    className="dark-input"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="input-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`dark-input ${errors.message ? 'error' : ''}`}
                  />
                  {errors.message && <div className="field-error-msg">{errors.message}</div>}
                </div>

                <button type="submit" className="btn-send-full">
                  <Send size={17} />
                  <span>Send Message</span>
                </button>

                {status === 'success' && (
                  <div className="form-feedback success" role="alert">
                    <CheckCircle2 size={18} />
                    <span>Opening your email client to send directly to {CONTACT_INFO.email}!</span>
                  </div>
                )}

                {status === 'error' && (
                  <div className="form-feedback error" role="alert">
                    <AlertCircle size={18} />
                    <span>Please check the highlighted fields before sending.</span>
                  </div>
                )}
              </form>
            </div>

            {/* Right: Contact Info + Socials */}
            <div>
              <h3 className="card-heading-row" style={{ marginBottom: '0.5rem' }}>
                <span>Contact Info</span>
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Reach out directly via email, phone, or social links below.
              </p>

              <div className="contact-info-list">
                <div className="contact-info-row">
                  <div className="contact-info-left">
                    <Mail size={19} />
                    <a href={`mailto:${CONTACT_INFO.email}`} className="contact-info-val">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    className="copy-mini-btn"
                    onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                    aria-label="Copy email"
                    title="Copy email"
                  >
                    {copied === 'email' ? <Check size={16} style={{ color: 'var(--accent)' }} /> : <Copy size={16} />}
                  </button>
                </div>

                <div className="contact-info-row">
                  <div className="contact-info-left">
                    <Phone size={19} />
                    <a href="tel:+919099213102" className="contact-info-val">
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    className="copy-mini-btn"
                    onClick={() => handleCopy(CONTACT_INFO.phone, 'phone')}
                    aria-label="Copy phone number"
                    title="Copy phone number"
                  >
                    {copied === 'phone' ? <Check size={16} style={{ color: 'var(--accent)' }} /> : <Copy size={16} />}
                  </button>
                </div>

                <div className="contact-info-row">
                  <div className="contact-info-left">
                    <MapPin size={19} />
                    <span className="contact-info-val">{CONTACT_INFO.location}</span>
                  </div>
                </div>
              </div>

              <div className="connect-row">
                <div className="connect-heading">Connect with Me</div>
                <div className="social-icon-row">
                  <a
                    href={CONTACT_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-circle-link"
                    aria-label="GitHub"
                  >
                    <GitHubBrandIcon size={20} />
                  </a>
                  <a
                    href={CONTACT_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-circle-link"
                    aria-label="LinkedIn"
                  >
                    <LinkedInBrandIcon size={20} />
                  </a>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="social-circle-link"
                    aria-label="Email"
                  >
                    <Mail size={20} />
                  </a>
                  <a
                    href="/assets/Ankit_Mor_Resume.pdf"
                    download="Ankit_Mor_Resume.pdf"
                    className="social-circle-link"
                    aria-label="Download Resume"
                    title="Download Resume PDF"
                  >
                    <Download size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Bottom-Right Coffee Mug Badge */}
          <div className="contact-corner-mug" aria-hidden="true">
            <div className="desk-coffee-mug">
              <div className="coffee-steam">
                <span />
                <span />
              </div>
              <div className="coffee-body">COFFEE</div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};

export default Contact;
