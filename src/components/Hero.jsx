import React from 'react';
import { MapPin, ArrowRight, Download, Mail, CheckCircle2, Code2, GraduationCap } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { resumeData } from '../data/resumeData';

const Hero = ({ onOpenResume }) => {
  const { personalInfo } = resumeData;

  return (
    <section
      id="about"
      style={{
        paddingTop: '7.5rem',
        paddingBottom: '3.5rem',
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div className="section-container" style={{ width: '100%' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Intro */}
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.35rem 0.9rem',
                borderRadius: 'var(--radius-full)',
                background: 'rgba(99, 102, 241, 0.1)',
                border: '1px solid rgba(99, 102, 241, 0.2)',
                color: 'var(--accent-primary)',
                fontSize: '0.85rem',
                fontWeight: 600,
                marginBottom: '1.25rem',
              }}
            >
              <GraduationCap size={16} />
              <span>Final-Year CSE @ Chandigarh University</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.3rem, 4.5vw, 3.4rem)',
                lineHeight: 1.2,
                marginBottom: '0.75rem',
                color: 'var(--text-primary)',
              }}
            >
              Hello, I'm <span className="highlight-text">{personalInfo.name}</span>
            </h1>

            <h2
              style={{
                fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                color: 'var(--text-secondary)',
                fontWeight: 600,
                marginBottom: '1.25rem',
              }}
            >
              Software Engineer & Full-Stack Developer
            </h2>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                color: 'var(--text-muted)',
                fontSize: '0.9rem',
                fontWeight: 500,
                marginBottom: '1.5rem',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <MapPin size={16} color="var(--accent-primary)" />
                {personalInfo.location}
              </span>
              <span>•</span>
              <span style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>Open for Software Roles</span>
            </div>

            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1rem',
                lineHeight: 1.7,
                marginBottom: '2rem',
                maxWidth: '560px',
              }}
            >
              {personalInfo.bio}
            </p>

            {/* CTAs & Social Links */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              <a href="#contact" className="btn btn-primary">
                <span>Contact Me</span>
                <ArrowRight size={18} />
              </a>

              <button onClick={onOpenResume} className="btn btn-secondary">
                <Download size={18} />
                <span>View Resume</span>
              </button>

              <div style={{ display: 'flex', gap: '0.6rem', marginLeft: '0.5rem' }}>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--glass-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-primary)',
                    transition: 'var(--transition)',
                  }}
                  title="GitHub"
                >
                  <GithubIcon size={18} />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--glass-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-primary)',
                    transition: 'var(--transition)',
                  }}
                  title="LinkedIn"
                >
                  <LinkedinIcon size={18} />
                </a>

                <a
                  href={personalInfo.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--glass-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-primary)',
                    transition: 'var(--transition)',
                  }}
                  title="LeetCode"
                >
                  <Code2 size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Developer Card */}
          <div className="glass-card" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '14px',
                  background: 'var(--accent-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '1.4rem',
                }}
              >
                AC
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>Aastha Chawla</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>B.E. Computer Science & Engineering</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={18} color="var(--accent-emerald)" />
                <span>Full-Stack Development (React & Spring Boot)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={18} color="var(--accent-emerald)" />
                <span>350+ DSA Problems Solved across platforms</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={18} color="var(--accent-emerald)" />
                <span>RESTful APIs, Spring Security & JWT</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={18} color="var(--accent-emerald)" />
                <span>Machine Learning with Python & Scikit-learn</span>
              </div>
            </div>

            <div
              style={{
                paddingTop: '1rem',
                borderTop: '1px solid var(--glass-border)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}
            >
              <span className="tag">React</span>
              <span className="tag">Spring Boot</span>
              <span className="tag">Java</span>
              <span className="tag">MySQL</span>
              <span className="tag">Python</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
