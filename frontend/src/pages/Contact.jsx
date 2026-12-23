import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Copy, Check, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error' | null
  const [copied, setCopied] = useState(false);

  const emailAddress = 'v831891@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="container section-padding">
      <div className="section-header">
        <div className="section-tag">
          <MessageSquare size={14} />
          <span>Get In Touch</span>
        </div>
        <h2 className="section-title">
          Let's Build Something <span className="gradient-text">Exceptional</span>
        </h2>
        <p className="section-subtitle">
          Have an exciting project, job opening, or just want to discuss modern web development? Drop me a message below.
        </p>
      </div>

      <div className="contact-grid">
        {/* Left: Contact Info & Channels */}
        <div className="contact-info-card glass-card">
          <h3 className="contact-headline">
            Start a <span className="gradient-text">Conversation</span>
          </h3>
          <p className="contact-subtext">
            I am actively seeking full-time web developer roles, frontend/full-stack engineering
            positions, and innovative projects. Feel free to connect directly.
          </p>

          <div className="contact-methods">
            {/* Email with 1-click Copy */}
            <div className="contact-method-item">
              <div className="method-icon-box">
                <Mail size={20} />
              </div>
              <div className="method-details">
                <div className="method-label">Direct Email</div>
                <a href={`mailto:${emailAddress}`} className="method-val">
                  {emailAddress}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="copy-btn"
                title="Copy email to clipboard"
                aria-label="Copy email"
              >
                {copied ? <Check size={18} color="#10b981" /> : <Copy size={18} />}
              </button>
            </div>

            {/* Phone */}
            <div className="contact-method-item">
              <div className="method-icon-box">
                <Phone size={20} />
              </div>
              <div className="method-details">
                <div className="method-label">Call / WhatsApp</div>
                <a href="tel:+916353253765" className="method-val">
                  +91 63532 53765
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="contact-method-item">
              <div className="method-icon-box">
                <MapPin size={20} />
              </div>
              <div className="method-details">
                <div className="method-label">Location</div>
                <div className="method-val">Amreli, Gujarat, India</div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="contact-socials-wrap">
            <div className="socials-label">Connect across platforms</div>
            <div className="social-buttons">
              <a
                href="https://github.com/student-vikas1210"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                title="GitHub"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                title="LinkedIn"
              >
                <LinkedinIcon size={20} />
              </a>
              <a
                href={`mailto:${emailAddress}`}
                className="hero-social-link"
                title="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Message Form */}
        <div className="contact-form-card glass-card">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">
                Your Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="e.g. John Doe"
                className="input-field"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">
                Your Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="e.g. john@example.com"
                className="input-field"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject" className="form-label">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="e.g. Web Development Inquiry / Job Opportunity"
                className="input-field"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about your project, team, or opportunity..."
                className="input-field"
                required
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={status === 'sending'}
              style={{ width: '100%' }}
            >
              {status === 'sending' ? (
                'Sending Message...'
              ) : (
                <>
                  Send Message <Send size={18} />
                </>
              )}
            </button>

            {status === 'success' && (
              <div className="form-status-alert success">
                <CheckCircle size={18} />
                <span>Thank you! Your message has been sent successfully. I will get back to you shortly.</span>
              </div>
            )}

            {status === 'error' && (
              <div className="form-status-alert error">
                <AlertCircle size={18} />
                <span>Unable to reach backend service directly. Please email me at {emailAddress}.</span>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Copied to clipboard Toast */}
      <div className={`toast-notice ${copied ? 'show' : ''}`}>
        <Check size={16} color="#10b981" />
        <span>Email copied to clipboard!</span>
      </div>
    </section>
  );
};

export default Contact;
