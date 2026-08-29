import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { platformMeta } from '../../data/platformMeta';
import PhoneFrame from './PhoneFrame';

const caseStudyFields = [
  { key: 'problem', label: 'Problem' },
  { key: 'role', label: 'My Role' },
  { key: 'uxDecision', label: 'UX Decision' },
  { key: 'outcome', label: 'Outcome' },
];

// Wide, self-contained "landscape" card — every case-study field is visible up front,
// no click-to-expand. Lives inside the horizontal scroller in Projects.jsx.
export default function ProjectCard({ project }) {
  const meta = platformMeta[project.platform];

  return (
    <div
      className="card project-scroll-card"
      style={{
        padding: '32px',
        borderColor: project.color + '22',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = project.color + '55';
        e.currentTarget.style.boxShadow = `0 20px 60px ${project.color}16`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = project.color + '22';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Top strip */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
        background: `linear-gradient(90deg, ${project.color}, transparent)`,
      }} />

      {/* Header row */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: '10px', marginBottom: '20px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <span style={{
            padding: '5px 14px', borderRadius: '100px',
            background: meta.color + '15', color: meta.color,
            fontSize: '0.72rem', fontFamily: 'Syne', fontWeight: 700,
          }}>
            {meta.label}
          </span>
          <span style={{ color: 'var(--gray)', fontSize: '0.78rem' }}>{project.duration}</span>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          {project.link !== '#' && (
            <a href={project.link} target="_blank" rel="noreferrer" data-hover="true" style={iconLinkStyle}>
              <FiExternalLink size={15} />
            </a>
          )}
          <a href={project.github} target="_blank" rel="noreferrer" data-hover="true" style={iconLinkStyle}>
            <FiGithub size={15} />
          </a>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '32px', flex: 1 }} className="project-card-body">

        {/* Visual column */}
        <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px', width: '176px' }}>
          {project.platform === 'mobile' ? (
            <PhoneFrame color={project.color} size="md">
              <span style={{ fontSize: '2.2rem', marginBottom: '6px' }}>{project.emoji}</span>
              <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '0.7rem', color: 'var(--white)', lineHeight: 1.3 }}>
                {project.title}
              </span>
            </PhoneFrame>
          ) : (
            <div style={{
              width: '100%', aspectRatio: '9 / 16', maxHeight: '280px',
              borderRadius: '18px',
              background: `linear-gradient(160deg, ${project.color}18, var(--dark4) 65%)`,
              border: `1px solid ${project.color}30`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '2.6rem',
            }}>
              {project.emoji}
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
            {project.tags.map(tag => (
              <span key={tag} style={{
                padding: '4px 11px', borderRadius: '100px',
                background: project.color + '12', color: project.color,
                fontSize: '0.68rem', fontFamily: 'Syne', fontWeight: 700,
                border: `1px solid ${project.color}28`,
              }}>{tag}</span>
            ))}
          </div>
        </div>

        {/* Case study */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{
            fontFamily: 'Syne', fontWeight: 800, fontSize: '1.35rem',
            marginBottom: '18px', color: 'var(--white)',
          }}>
            {project.title}
          </h3>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '18px 24px',
          }} className="project-case-grid">
            {caseStudyFields.map(field => (
              <div key={field.key}>
                <p style={{
                  fontFamily: 'Inter', fontWeight: 800, fontSize: '0.68rem',
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  color: project.color, marginBottom: '6px',
                }}>
                  {field.label}
                </p>
                <p style={{ color: 'var(--white-soft)', lineHeight: 1.65, fontSize: '0.86rem', margin: 0 }}>
                  {project[field.key]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const iconLinkStyle = {
  width: '34px', height: '34px', borderRadius: '10px',
  border: '1px solid var(--border)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: 'var(--gray)', transition: 'all 0.2s',
  flexShrink: 0,
};
