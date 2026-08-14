import React from 'react';
import { Code2, Rocket, Flame, Award } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const iconMap = {
  Code2: Code2,
  Rocket: Rocket,
  Flame: Flame,
  Award: Award,
};

const StatsBar = () => {
  const { stats } = resumeData;

  return (
    <section style={{ padding: '2rem 1.5rem', position: 'relative', zIndex: 2 }}>
      <div className="section-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {stats.map((stat, idx) => {
            const IconComponent = iconMap[stat.icon] || Code2;
            return (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem',
                }}
              >
                <div
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '16px',
                    background: `${stat.color}15`,
                    border: `1px solid ${stat.color}30`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <IconComponent size={26} color={stat.color} />
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: '1.8rem',
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      lineHeight: 1.1,
                    }}
                  >
                    {stat.value}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
