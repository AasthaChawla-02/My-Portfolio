import React from 'react';
import { X, Download, Printer, FileText, CheckCircle2, MapPin, Mail, Phone } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const ResumeModal = ({ isOpen, onClose, showToast }) => {
  if (!isOpen) return null;

  const { personalInfo, skills, projects, dsa, education, achievements } = resumeData;

  const handlePrintOrDownload = () => {
    window.print();
    if (showToast) showToast('Print / Save PDF prompt opened!');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '850px',
          width: '100%',
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: '2.5rem',
          position: 'relative',
          background: '#ffffff',
          color: '#0f172a',
          borderRadius: 'var(--radius-lg)',
        }}
      >
        {/* Modal Controls */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '2rem',
            paddingBottom: '1rem',
            borderBottom: '2px solid #e2e8f0',
          }}
          className="no-print"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#6366f1', fontWeight: 700 }}>
            <FileText size={22} />
            <span style={{ fontSize: '1.1rem' }}>Resume Preview — {personalInfo.name}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              onClick={handlePrintOrDownload}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.5rem 1rem',
                borderRadius: '999px',
                background: '#6366f1',
                color: '#ffffff',
                border: 'none',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <Download size={16} />
              <span>Save / Print PDF</span>
            </button>
            <button
              onClick={onClose}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: '#f1f5f9',
                border: 'none',
                color: '#475569',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable Resume Document View */}
        <div id="printable-resume">
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '1.5rem', borderBottom: '2px solid #0f172a', paddingBottom: '1rem' }}>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {personalInfo.name}
            </h1>
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1.25rem', marginTop: '0.5rem', fontSize: '0.88rem', color: '#475569', fontWeight: 500 }}>
              <span>{personalInfo.phone}</span>
              <span>•</span>
              <span>{personalInfo.email}</span>
              <span>•</span>
              <span>{personalInfo.location}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', marginTop: '0.35rem', fontSize: '0.85rem', color: '#6366f1', fontWeight: 600 }}>
              <span>LinkedIn</span> • <span>LeetCode</span> • <span>GitHub</span>
            </div>
          </div>

          {/* Objective */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#0f172a', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.25rem', marginBottom: '0.6rem' }}>
              CAREER OBJECTIVE
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.6 }}>
              {personalInfo.bio}
            </p>
          </div>

          {/* Technical Skills */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#0f172a', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.25rem', marginBottom: '0.6rem' }}>
              SKILLS
            </h3>
            <ul style={{ fontSize: '0.88rem', color: '#334155', lineHeight: 1.7, paddingLeft: '1.25rem' }}>
              <li><strong>Frontend:</strong> React, HTML, CSS, JavaScript</li>
              <li><strong>Backend:</strong> Spring Boot, Spring Security, Spring Data JPA, Hibernate, REST APIs, JWT Authentication</li>
              <li><strong>Machine Learning:</strong> NumPy, Pandas, Scikit-learn</li>
              <li><strong>Languages:</strong> Java, Python, C++, SQL</li>
              <li><strong>Database:</strong> MySQL</li>
              <li><strong>Tools:</strong> Git, GitHub, Postman, IntelliJ IDEA, VS Code</li>
              <li><strong>Core CS:</strong> Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, Computer Networks</li>
            </ul>
          </div>

          {/* Projects */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#0f172a', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.25rem', marginBottom: '0.8rem' }}>
              PROJECTS
            </h3>
            {projects.map((proj, idx) => (
              <div key={idx} style={{ marginBottom: '1.2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.95rem' }}>
                  <span>{proj.title} | <span style={{ fontWeight: 500, color: '#475569' }}>{proj.techStack.join(', ')}</span></span>
                  <span>{proj.date}</span>
                </div>
                <ul style={{ fontSize: '0.86rem', color: '#334155', lineHeight: 1.5, paddingLeft: '1.25rem', marginTop: '0.35rem' }}>
                  {proj.highlights.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* DSA */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#0f172a', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.25rem', marginBottom: '0.6rem' }}>
              DATA STRUCTURES & PROBLEM SOLVING
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#334155' }}>
              Solved 350+ problems across LeetCode, GFG, CodeChef
            </p>
          </div>

          {/* Education */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#0f172a', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.25rem', marginBottom: '0.6rem' }}>
              EDUCATION
            </h3>
            {education.map((edu, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.88rem' }}>
                <div>
                  <strong>{edu.institution}</strong> — <i>{edu.degree} ({edu.field})</i>
                </div>
                <span>({edu.duration})</span>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div>
            <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#0f172a', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.25rem', marginBottom: '0.6rem' }}>
              ACHIEVEMENTS
            </h3>
            <ul style={{ fontSize: '0.88rem', color: '#334155', paddingLeft: '1.25rem', lineHeight: 1.6 }}>
              {achievements.map((ach, idx) => (
                <li key={idx}><strong>{ach.title}</strong> — {ach.description}</li>
              ))}
            </ul>
          </div>
        </div>

        <style>{`
          @media print {
            .no-print { display: none !important; }
            body { background: #ffffff !important; color: #000000 !important; }
            .modal-overlay { position: static !important; background: none !important; backdrop-filter: none !important; }
            .glass-card { box-shadow: none !important; border: none !important; max-width: 100% !important; padding: 0 !important; }
          }
        `}</style>
      </div>
    </div>
  );
};

export default ResumeModal;
