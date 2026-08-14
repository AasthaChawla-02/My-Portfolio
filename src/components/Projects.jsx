import React, { useState } from 'react';
import { ArrowUpRight, Calendar, Sparkles, CheckCircle2, ExternalLink } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { resumeData } from '../data/resumeData';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const { projects } = resumeData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-container">
      <div className="section-title">
        <h2>Featured <span className="highlight-text">Projects</span></h2>
        <p>Full-stack web applications built with React, Spring Boot, Spring Security, JWT, MySQL, and Python ML.</p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '2rem',
        }}
      >
        {projects.map((project) => (
          <div
            key={project.id}
            className="glass-card"
            style={{
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Top Badge */}
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.25rem',
                }}
              >
                <span className="tag">
                  <Sparkles size={14} />
                  {project.category}
                </span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Calendar size={14} />
                  {project.date}
                </span>
              </div>

              <h3
                style={{
                  fontSize: '1.4rem',
                  marginBottom: '0.65rem',
                  color: 'var(--text-primary)',
                  lineHeight: 1.3,
                }}
              >
                {project.title}
              </h3>

              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  marginBottom: '1.25rem',
                }}
              >
                {project.tagline}
              </p>

              {/* Key Bullet Highlights Preview */}
              <div style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {project.highlights.slice(0, 3).map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={16} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Tags */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.45rem',
                  marginBottom: '1.75rem',
                }}
              >
                {project.techStack.map((tech, i) => (
                  <span key={i} className="tag" style={{ fontSize: '0.78rem' }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs: Direct GitHub Repo + Full Architecture Modal */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                onClick={() => setSelectedProject(project)}
                className="btn btn-primary"
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  padding: '0.75rem 0.9rem',
                  fontSize: '0.88rem',
                }}
              >
                <span>Full Architecture</span>
                <ArrowUpRight size={16} />
              </button>

              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{
                  padding: '0.75rem 0.9rem',
                  fontSize: '0.88rem',
                  textDecoration: 'none',
                }}
                title="Open GitHub Repository directly"
              >
                <GithubIcon size={16} />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};

export default Projects;
