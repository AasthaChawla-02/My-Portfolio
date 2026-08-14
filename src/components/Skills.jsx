import React, { useState } from 'react';
import { Layers, Server, Brain, Code, Database, Wrench, CheckCircle, Cpu, ShieldCheck } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const Skills = () => {
  const { skills } = resumeData;
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Skills', icon: Layers },
    { id: 'backend', label: 'Backend (Spring Boot)', icon: Server },
    { id: 'frontend', label: 'Frontend (React)', icon: Code },
    { id: 'ml', label: 'Machine Learning', icon: Brain },
    { id: 'languages', label: 'Languages & DB', icon: Database },
    { id: 'tools', label: 'Tools & Core CS', icon: Wrench },
  ];

  const getFilteredSkills = () => {
    if (activeTab === 'backend') return { backend: skills.backend };
    if (activeTab === 'frontend') return { frontend: skills.frontend };
    if (activeTab === 'ml') return { ml: skills.ml };
    if (activeTab === 'languages') return { languages: skills.languages, databases: skills.databases };
    if (activeTab === 'tools') return { tools: skills.tools, coreCS: skills.coreCS };
    return skills;
  };

  const currentSkills = getFilteredSkills();

  return (
    <section id="skills" className="section-container">
      <div className="section-title">
        <h2>Technical <span className="highlight-text">Skills</span></h2>
        <p>Technical stack and core computer science competencies from full-stack development to machine learning.</p>
      </div>

      {/* Tabs Row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '0.6rem',
          marginBottom: '2.5rem',
        }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.55rem 1.15rem',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontWeight: 600,
                fontSize: '0.88rem',
                border: '1px solid',
                borderColor: isActive ? 'var(--accent-primary)' : 'var(--glass-border)',
                background: isActive ? 'var(--accent-primary)' : 'var(--bg-card)',
                color: isActive ? '#ffffff' : 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'var(--transition)',
              }}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Clean Skill Category Cards (No Percentages/Bars) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {/* Backend Card */}
        {currentSkills.backend && (
          <div className="glass-card" style={{ padding: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ padding: '0.55rem', borderRadius: '10px', background: 'rgba(99, 102, 241, 0.12)', color: 'var(--accent-primary)' }}>
                <Server size={20} />
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>Backend Development</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {skills.backend.map((item, i) => (
                <span
                  key={i}
                  style={{
                    padding: '0.45rem 0.9rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(99, 102, 241, 0.08)',
                    border: '1px solid rgba(99, 102, 241, 0.2)',
                    color: 'var(--text-primary)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Frontend Card */}
        {currentSkills.frontend && (
          <div className="glass-card" style={{ padding: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ padding: '0.55rem', borderRadius: '10px', background: 'rgba(139, 92, 246, 0.12)', color: 'var(--accent-secondary)' }}>
                <Code size={20} />
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>Frontend Development</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {skills.frontend.map((item, i) => (
                <span
                  key={i}
                  style={{
                    padding: '0.45rem 0.9rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(139, 92, 246, 0.08)',
                    border: '1px solid rgba(139, 92, 246, 0.2)',
                    color: 'var(--text-primary)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Machine Learning Card */}
        {currentSkills.ml && (
          <div className="glass-card" style={{ padding: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ padding: '0.55rem', borderRadius: '10px', background: 'rgba(2, 132, 199, 0.12)', color: 'var(--accent-cyan)' }}>
                <Brain size={20} />
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>Machine Learning</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {skills.ml.map((item, i) => (
                <span
                  key={i}
                  style={{
                    padding: '0.45rem 0.9rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(2, 132, 199, 0.08)',
                    border: '1px solid rgba(2, 132, 199, 0.2)',
                    color: 'var(--text-primary)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Languages & Databases Card */}
        {(currentSkills.languages || currentSkills.databases) && (
          <div className="glass-card" style={{ padding: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ padding: '0.55rem', borderRadius: '10px', background: 'rgba(245, 158, 11, 0.12)', color: 'var(--accent-amber)' }}>
                <Database size={20} />
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>Languages & Databases</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {skills.languages.map((item, i) => (
                <span
                  key={i}
                  style={{
                    padding: '0.45rem 0.9rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(245, 158, 11, 0.08)',
                    border: '1px solid rgba(245, 158, 11, 0.2)',
                    color: 'var(--text-primary)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
                >
                  {item.name}
                </span>
              ))}
              {skills.databases.map((item, i) => (
                <span
                  key={`db-${i}`}
                  style={{
                    padding: '0.45rem 0.9rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(245, 158, 11, 0.08)',
                    border: '1px solid rgba(245, 158, 11, 0.2)',
                    color: 'var(--text-primary)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Developer Tools & Core CS Card */}
        {(currentSkills.tools || currentSkills.coreCS) && (
          <div className="glass-card" style={{ padding: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ padding: '0.55rem', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.12)', color: 'var(--accent-emerald)' }}>
                <Cpu size={20} />
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>Core CS & Developer Tools</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {skills.tools.map((t, i) => (
                <span
                  key={i}
                  style={{
                    padding: '0.45rem 0.9rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(16, 185, 129, 0.08)',
                    border: '1px solid rgba(16, 185, 129, 0.2)',
                    color: 'var(--text-primary)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
                >
                  {t.name}
                </span>
              ))}
              {skills.coreCS.map((c, i) => (
                <span
                  key={`cs-${i}`}
                  style={{
                    padding: '0.45rem 0.9rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(99, 102, 241, 0.08)',
                    border: '1px solid rgba(99, 102, 241, 0.2)',
                    color: 'var(--text-primary)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
                >
                  {c.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Interpersonal Skills Row */}
      <div
        className="glass-card"
        style={{
          marginTop: '2rem',
          padding: '1.25rem 1.75rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <CheckCircle size={20} color="var(--accent-emerald)" />
          <span style={{ fontWeight: 700, fontSize: '0.98rem' }}>Interpersonal Competencies:</span>
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          {skills.softSkills.map((skill, i) => (
            <span
              key={i}
              style={{
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-primary)',
                border: '1px solid var(--glass-border)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--text-secondary)',
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
