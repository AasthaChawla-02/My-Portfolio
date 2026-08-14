import React from 'react';
import { GraduationCap, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const Education = () => {
  const { education } = resumeData;

  return (
    <section id="education" className="section-container">
      <div className="section-title">
        <h2>Academic <span className="gradient-text">Background</span></h2>
        <p>Formal education trajectory in Computer Science Engineering and High School foundations.</p>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
        {/* Vertical Timeline Line */}
        <div
          style={{
            position: 'absolute',
            left: '28px',
            top: '20px',
            bottom: '20px',
            width: '2px',
            background: 'linear-gradient(180deg, var(--accent-primary) 0%, rgba(99, 102, 241, 0.1) 100%)',
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {education.map((item, idx) => (
            <div key={idx} style={{ display: 'flex', gap: '1.75rem', position: 'relative' }}>
              {/* Timeline Icon */}
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: item.current ? 'var(--gradient-brand)' : 'var(--bg-card)',
                  border: `2px solid ${item.current ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  boxShadow: item.current ? 'var(--shadow-glow)' : 'none',
                  flexShrink: 0,
                  zIndex: 2,
                }}
              >
                <GraduationCap size={24} />
              </div>

              {/* Education Card */}
              <div className="glass-card" style={{ flex: 1, padding: '1.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)' }}>{item.degree}</h3>
                    <p style={{ fontSize: '1.02rem', color: 'var(--accent-primary)', fontWeight: 600 }}>{item.field}</p>
                  </div>
                  <span className="tag" style={{ background: item.current ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.05)', color: item.current ? 'var(--accent-emerald)' : 'var(--text-secondary)' }}>
                    <Calendar size={14} />
                    {item.duration}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '0.75rem' }}>
                  <MapPin size={16} color="var(--accent-primary)" />
                  <span>{item.institution}, {item.location}</span>
                </div>

                {item.status && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', color: 'var(--accent-emerald)', fontWeight: 600 }}>
                    <CheckCircle size={14} />
                    <span>{item.status}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
