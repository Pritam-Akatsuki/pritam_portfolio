import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { experience } from '../data/data';
import TimelineCheckpoint from './ui/TimelineCheckpoint';
import useReducedMotion from '../hooks/useReducedMotion';

export default function Experience() {
  const [activeId, setActiveId] = useState(experience[0]?.id ?? null);
  const timelineRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.8', 'end 0.4'],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <section id="experience" style={{ background: 'var(--dark2)', padding: '100px 0' }}>
      <div style={{ width: '100%', padding: '0 clamp(20px, 5vw, 80px)', boxSizing: 'border-box' }}>

        {/* Section header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          style={{ marginBottom: '56px' }}
        >
          <span className="section-label">My Journey</span>
          <h2 className="section-title" style={{ marginBottom: '10px' }}>
            Work <span className="highlight">Experience</span>
          </h2>
          <p style={{ color: 'var(--gray)', fontSize: '0.92rem', maxWidth: '480px', lineHeight: 1.7 }}>
            Scroll through — or tap a checkpoint — to follow the path from my first internship to where I am today.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} style={{ position: 'relative', paddingLeft: 'clamp(24px, 4vw, 44px)' }}>

          {/* Track (dim, always full) */}
          <div style={{
            position: 'absolute',
            left: 0,
            top: '12px',
            bottom: '12px',
            width: '2px',
            background: 'var(--border)',
            borderRadius: '2px',
          }} />

          {/* Fill (grows top-to-bottom in sync with scroll through the timeline) */}
          <motion.div style={{
            position: 'absolute',
            left: 0,
            top: '12px',
            bottom: '12px',
            width: '2px',
            borderRadius: '2px',
            transformOrigin: 'top',
            scaleY: prefersReduced ? 1 : lineProgress,
            background: 'linear-gradient(to bottom, var(--yellow), var(--orange))',
            boxShadow: '0 0 12px rgba(255,214,0,0.35)',
            willChange: 'transform',
          }} />

          {experience.map((exp, index) => (
            <TimelineCheckpoint
              key={exp.id}
              exp={exp}
              index={index}
              isActive={activeId === exp.id}
              onActivate={setActiveId}
            />
          ))}

          {/* Next stop */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={{ position: 'relative' }}
          >
            <div style={{
              position: 'absolute',
              left: 'calc(-1 * clamp(24px, 4vw, 44px))',
              top: '18px',
              width: '12px', height: '12px',
              borderRadius: '50%',
              background: 'var(--green)',
              transform: 'translateX(-5px)',
              animation: 'pulse-glow 1.8s infinite',
            }} />
            <div style={{
              borderRadius: '16px',
              border: '1.5px dashed rgba(0,255,135,0.25)',
              padding: '18px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}>
              <span style={{
                width: '8px', height: '8px', borderRadius: '50%',
                background: 'var(--green)', flexShrink: 0,
              }} />
              <span style={{
                fontFamily: 'Inter', fontWeight: 700,
                fontSize: '0.82rem', color: 'var(--green)',
              }}>
                Next stop — open to new opportunities
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
