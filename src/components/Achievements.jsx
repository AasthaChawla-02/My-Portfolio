import React from 'react';
import { Flame, Award, Cpu, Zap, Trophy, ShieldCheck } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const iconMap = {
  Flame: Flame,
  Award: Award,
  Cpu: Cpu,
  Zap: Zap,
};

const Achievements = () => {
  const { achievements } = resumeData;

  return (
    <section id="achievements" className="section-container" style={{ paddingTop: '2rem' }}>
      <div className="section-title">
        <h2>Honors & <span className="gradient-text">Certifications</span></h2>
        <p>Key milestones, virtual internship programs, and competitive coding recognitions.</p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {achievements.map((item, idx) => {
          const IconComponent = iconMap[item.icon] || Trophy;
          return (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '16px',
                    background: `${item.badgeColor}15`,
                    border: `1px solid ${item.badgeColor}30`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.25rem',
                  }}
                >
                  <IconComponent size={28} color={item.badgeColor} />
                </div>

                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: item.badgeColor,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '0.35rem',
                    display: 'block',
                  }}
                >
                  {item.issuer}
                </span>

                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.65rem' }}>
                  {item.title}
                </h3>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                  {item.description}
                </p>
              </div>

              <div
                style={{
                  marginTop: '1.5rem',
                  paddingTop: '0.85rem',
                  borderTop: '1px solid var(--glass-border)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.82rem',
                  color: 'var(--accent-emerald)',
                  fontWeight: 600,
                }}
              >
                <ShieldCheck size={16} />
                <span>Verified Certification</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Achievements;
