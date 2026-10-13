import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Check, 
  Copy, 
  AlertCircle, 
  CheckCircle2, 
  MessageSquare,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { Github, Linkedin } from './Icons';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [copiedField, setCopiedField] = useState(null);
  const [submissionStatus, setSubmissionStatus] = useState(null); // null | 'success' | 'error'

  const contactInfo = {
    email: 'ankitmor1811@gmail.com',
    phone: '+91 9099213102',
    location: 'Junagadh, India',
    linkedin: 'https://www.linkedin.com/in/ankit-mor/',
    github: 'https://github.com/ankitmor96/'
  };

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for field once user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    if (submissionStatus) {
      setSubmissionStatus(null);
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter a message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmissionStatus('error');
      return;
    }

    setErrors({});
    
    // Transparent delivery via native mailto
    // Per requirements: "Do not pretend that a message has been sent unless a backend or email service is configured."
    const subjectLine = encodeURIComponent(formData.subject.trim() || `Portfolio Inquiry from ${formData.name}`);
    const emailBody = encodeURIComponent(
      `Hi Ankit,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoUrl = `mailto:${contactInfo.email}?subject=${subjectLine}&body=${emailBody}`;

    setSubmissionStatus('success');

    // Trigger user's mail client transparently
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <MessageSquare size={14} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">
            Let's Build Something <span className="highlight-gradient">Great Together</span>
          </h2>
          <p className="section-subtitle">
            Whether you have a full-time role, a collaborative project, or an inquiry, 
            my inbox is open.
          </p>
        </div>

        <div className="contact-layout">
          
          {/* Contact Details & Social Cards */}
          <div className="contact-info-col">
            <div className="info-card">
              <h3 className="info-card-heading">Contact Information</h3>
              <p className="info-card-lead">
                Feel free to reach out directly through email, phone, or connect on professional networks.
              </p>

              <div className="contact-cards-stack">
                
                {/* Email Item */}
                <div className="contact-item-box">
                  <div className="item-icon-box">
                    <Mail size={20} className="contact-icon" />
                  </div>
                  <div className="item-details">
                    <span className="item-label">Email Address</span>
                    <a href={`mailto:${contactInfo.email}`} className="item-link">
                      {contactInfo.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(contactInfo.email, 'email')}
                    className="btn-copy"
                    title="Copy Email"
                    aria-label="Copy Email"
                  >
                    {copiedField === 'email' ? <Check size={16} className="text-success" /> : <Copy size={16} />}
                  </button>
                </div>

                {/* Phone Item */}
                <div className="contact-item-box">
                  <div className="item-icon-box">
                    <Phone size={20} className="contact-icon" />
                  </div>
                  <div className="item-details">
                    <span className="item-label">Phone Number</span>
                    <a href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`} className="item-link">
                      {contactInfo.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(contactInfo.phone, 'phone')}
                    className="btn-copy"
                    title="Copy Phone Number"
                    aria-label="Copy Phone Number"
                  >
                    {copiedField === 'phone' ? <Check size={16} className="text-success" /> : <Copy size={16} />}
                  </button>
                </div>

                {/* Location Item */}
                <div className="contact-item-box">
                  <div className="item-icon-box">
                    <MapPin size={20} className="contact-icon" />
                  </div>
                  <div className="item-details">
                    <span className="item-label">Location</span>
                    <span className="item-static">{contactInfo.location}</span>
                  </div>
                </div>

              </div>

              {/* Profiles Box */}
              <div className="profiles-box">
                <span className="profiles-title">Connect Professionally:</span>
                <div className="profiles-links-row">
                  <a
                    href={contactInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn linkedin-btn"
                  >
                    <Linkedin size={18} />
                    <span>LinkedIn Profile</span>
                    <ExternalLink size={14} className="social-arrow" />
                  </a>

                  <a
                    href={contactInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn github-btn"
                  >
                    <Github size={18} />
                    <span>GitHub Profile</span>
                    <ExternalLink size={14} className="social-arrow" />
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-col">
            <div className="form-card">
              <h3 className="form-card-heading">Send a Direct Message</h3>
              <p className="form-card-sub">
                Fill in the details below. Once verified, your message is pre-composed to send directly.
              </p>

              {/* Notification Status Banner */}
              {submissionStatus === 'success' && (
                <div className="alert-box alert-success" role="alert">
                  <CheckCircle2 size={18} className="alert-icon" />
                  <div>
                    <strong>Validated! Opening your mail client...</strong>
                    <p>
                      Your email client has been triggered to send directly to <code>{contactInfo.email}</code>. 
                      You can also reach out straight to the address above.
                    </p>
                  </div>
                </div>
              )}

              {submissionStatus === 'error' && (
                <div className="alert-box alert-error" role="alert">
                  <AlertCircle size={18} className="alert-icon" />
                  <div>
                    <strong>Please check the form fields</strong>
                    <p>Make sure your name, email, and message are filled out properly.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="contact-form">
                
                {/* Name Field */}
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name <span className="req">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                {/* Email Field */}
                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    Email Address <span className="req">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="e.g. john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                {/* Subject Field */}
                <div className="form-group">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="e.g. Opportunity for MERN Stack Developer"
                    value={formData.subject}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                {/* Message Field */}
                <div className="form-group">
                  <label htmlFor="contact-message" className="form-label">
                    Message <span className="req">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    className={`form-input form-textarea ${errors.message ? 'input-error' : ''}`}
                  />
                  {errors.message && <span className="error-text">{errors.message}</span>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn btn-primary btn-submit-full"
                >
                  <Send size={18} />
                  <span>Send Message via Email</span>
                </button>

                <p className="form-disclaimer">
                  🔒 Note: Directly creates an email to <strong>ankitmor1811@gmail.com</strong> without 
                  storing data on third-party servers.
                </p>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
