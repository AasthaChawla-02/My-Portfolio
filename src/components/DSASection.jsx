import React from 'react';
import { Code2, Flame, CheckCircle2, Cpu } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const DSASection = () => {
  const { dsa } = resumeData;

  const topics = [
    'Arrays & Strings',
    'Linked Lists & Stacks',
    'Trees & Graphs',
    'Dynamic Programming',
    'Recursion & Backtracking',
    'Algorithms & Complexity',
    'DBMS & SQL Queries',
    'Object-Oriented Design'
  ];

  return (
    <section id="dsa" className="section-container">
      <div className="glass-card" style={{ padding: '2.5rem 2rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Solved Stats & Highlights */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
              <span className="tag">
                <Flame size={14} />
                Problem Solving & DSA
              </span>
            </div>

            <h2 style={{ fontSize: '2.1rem', marginBottom: '0.85rem' }}>
              Data Structures & <span className="highlight-text">Problem Solving</span>
            </h2>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '1.75rem' }}>
              Consistently sharpening core algorithmic foundations and optimizing code efficiency across competitive coding platforms.
            </p>

            {/* Solved Big Counter */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                padding: '1rem 1.25rem',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-primary)',
                border: '1px solid var(--glass-border)',
                marginBottom: '1.5rem',
              }}
            >
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '12px',
                  background: 'rgba(245, 158, 11, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-amber)',
                }}
              >
                <Code2 size={28} />
              </div>
              <div>
                <h3 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
                  {dsa.solvedCount}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  Problems Solved across {dsa.platforms.join(', ')}
                </p>
              </div>
            </div>

            {/* Bullet Highlights */}
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', listStyle: 'none' }}>
              {dsa.highlights.map((item, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={16} color="var(--accent-amber)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Clean Topic Badges (No Question Counts) */}
          <div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Cpu size={18} color="var(--accent-primary)" />
              <span>Core Algorithm & Data Structure Areas</span>
            </h3>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              {topics.map((t, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: '0.55rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--glass-border)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DSASection;
