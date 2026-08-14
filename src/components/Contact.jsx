import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { resumeData } from '../data/resumeData';

const Contact = ({ showToast }) => {
  const { personalInfo } = resumeData;
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Direct Web3Forms submission to aasthachawla2004@gmail.com inbox
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: 'f82bd0b1-b465-4143-97db-819c76a25c6e',
          name: formData.name,
          email: formData.email,
          subject: `[Portfolio] ${formData.subject}`,
          message: formData.message,
          from_name: 'Aastha Chawla Portfolio'
        })
      });

      const result = await response.json();

      if (result.success) {
        showToast('🎉 Message sent successfully! Delivered straight to Aastha\'s Gmail inbox.');
        setFormData({ name: '', email: '', subject: '', message: '' });
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      } else {
        // Fallback to mailto if needed
        const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
        window.location.href = mailtoUrl;
        showToast('Opening mail app fallback...');
      }
    } catch (error) {
      const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
      window.location.href = mailtoUrl;
      showToast('Opening mail app fallback...');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    showToast(`Copied ${type} to clipboard!`);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <section id="contact" className="section-container">
      <div className="section-title">
        <h2>Get In <span className="highlight-text">Touch</span></h2>
        <p>Whether you have a software engineering opportunity, project inquiry, or just want to connect, feel free to reach out!</p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3rem',
        }}
      >
        {/* Left Column: Direct Contact Info & Copy Buttons */}
        <div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            Let's build something <span className="highlight-text">meaningful</span> together.
          </h3>

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '2rem' }}>
            I am currently open to Full-Stack (React & Spring Boot) and Software Engineering roles. Feel free to contact me directly via email or phone.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
            {/* Phone */}
            <div
              className="glass-card"
              style={{
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.65rem', borderRadius: '10px', background: 'rgba(99, 102, 241, 0.12)', color: 'var(--accent-primary)' }}>
                  <Phone size={22} />
                </div>
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block' }}>PHONE</span>
                  <span style={{ fontSize: '0.95rem', color: 'var(--text-primary)', fontWeight: 700 }}>{personalInfo.phone}</span>
                </div>
              </div>
              <button
                onClick={() => handleCopy(personalInfo.phone, 'Phone Number')}
                className="btn btn-secondary"
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.82rem' }}
              >
                {copied === 'Phone Number' ? <CheckCircle2 size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
                <span>{copied === 'Phone Number' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* Email */}
            <div
              className="glass-card"
              style={{
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.65rem', borderRadius: '10px', background: 'rgba(139, 92, 246, 0.12)', color: 'var(--accent-secondary)' }}>
                  <Mail size={22} />
                </div>
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block' }}>EMAIL</span>
                  <span style={{ fontSize: '0.92rem', color: 'var(--text-primary)', fontWeight: 700 }}>{personalInfo.email}</span>
                </div>
              </div>
              <button
                onClick={() => handleCopy(personalInfo.email, 'Email Address')}
                className="btn btn-secondary"
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.82rem' }}
              >
                {copied === 'Email Address' ? <CheckCircle2 size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
                <span>{copied === 'Email Address' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* Location */}
            <div
              className="glass-card"
              style={{
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              <div style={{ padding: '0.65rem', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.12)', color: 'var(--accent-emerald)' }}>
                <MapPin size={22} />
              </div>
              <div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block' }}>LOCATION</span>
                <span style={{ fontSize: '0.95rem', color: 'var(--text-primary)', fontWeight: 700 }}>{personalInfo.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>Send Me a Message</h3>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                Your Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--text-primary)',
                  fontSize: '0.92rem',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                Your Email Address
              </label>
              <input
                type="email"
                required
                placeholder="e.g. john@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--text-primary)',
                  fontSize: '0.92rem',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                Subject
              </label>
              <input
                type="text"
                required
                placeholder="Software Engineer Opportunity / Inquiry"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--text-primary)',
                  fontSize: '0.92rem',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                Message
              </label>
              <textarea
                rows={4}
                required
                placeholder="Write your message..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--text-primary)',
                  fontSize: '0.92rem',
                  outline: 'none',
                  resize: 'vertical',
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '0.8rem' }}
            >
              {isSubmitting ? (
                <span>Sending Message...</span>
              ) : (
                <>
                  <Send size={16} />
                  <span>Send Message to Aastha</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
