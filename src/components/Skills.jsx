import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { skills } from '../data/data';
import SkillMeter from './ui/SkillMeter';
import useReducedMotion from '../hooks/useReducedMotion';

const categories = ['Frontend', 'eCommerce', 'Backend', 'Tools'];
const N = categories.length;

function SkillsPinned() {
  const wrapperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActiveIndex(idx);
  });

  return (
    <>
    <section
      id="skills"
      ref={wrapperRef}
      style={{ height: `${N * 100}dvh`, position: 'relative', padding: 0 }}
    >
      <div style={{
        position: 'sticky', top: 0, height: '100dvh',
        overflow: 'hidden', display: 'flex', flexDirection: 'column',
        justifyContent: 'center',
      }}>
        <div className="container" style={{ width: '100%' }}>

          <div style={{ marginBottom: '40px' }}>
            <span className="section-label">What I Know</span>
            <h2 className="section-title" style={{ marginBottom: '14px' }}>
              Tech <span className="highlight">Stack</span>
            </h2>

            {/* Stepper */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <span style={{
                fontFamily: 'Inter', fontWeight: 800, fontSize: '0.95rem',
                color: 'var(--yellow)',
              }}>
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span style={{ color: 'var(--gray)', fontSize: '0.85rem' }}>
                / {String(N).padStart(2, '0')} — {categories[activeIndex]}
              </span>
              <div style={{ display: 'flex', gap: '6px' }}>
                {categories.map((c, i) => (
                  <span key={c} style={{
                    width: i === activeIndex ? '28px' : '8px',
                    height: '4px', borderRadius: '100px',
                    background: i === activeIndex ? 'var(--yellow)' : 'var(--border)',
                    transition: 'width 0.3s ease, background 0.3s ease',
                    display: 'inline-block',
                  }} />
                ))}
              </div>
            </div>
          </div>

          {/* Panels — only one category is ever mounted at a time, so text can never overlap */}
          <div className="skills-panels" style={{ position: 'relative', minHeight: '240px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={categories[activeIndex]}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                style={{ position: 'absolute', inset: 0, willChange: 'transform, opacity' }}
              >
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  columnGap: '48px',
                }}>
                  {skills.filter(s => s.category === categories[activeIndex]).map((skill, j) => (
                    <SkillMeter key={skill.name} skill={skill} index={j} />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          #skills .container > div:nth-of-type(2) > div > div {
            grid-template-columns: 1fr !important;
          }
          #skills .skills-panels {
            min-height: 420px !important;
          }
        }
      `}</style>
    </section>

    <div style={{ padding: '60px 0 40px', overflow: 'hidden', position: 'relative' }}>
      <div style={{
        display: 'flex', gap: '40px',
        animation: 'marquee 20s linear infinite',
        width: 'max-content',
      }}>
        {[...skills, ...skills].map((s, i) => (
          <span key={i} style={{
            fontFamily: 'Syne', fontWeight: 700, fontSize: '0.78rem',
            letterSpacing: '0.15em', textTransform: 'uppercase',
            color: 'var(--dark4)',
            WebkitTextStroke: '1px var(--dark4)',
            whiteSpace: 'nowrap',
          }}>
            {s.name} ✦
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
    </>
  );
}

// Accessible, non-scroll-scrubbed fallback for prefers-reduced-motion: click-through tabs, no pinning.
function SkillsStatic() {
  const [activeTab, setActiveTab] = useState(categories[0]);
  const filtered = skills.filter(s => s.category === activeTab);

  return (
    <section id="skills">
      <div className="container">
        <div style={{ marginBottom: '48px' }}>
          <span className="section-label">What I Know</span>
          <h2 className="section-title">
            Tech <span className="highlight">Stack</span>
          </h2>
        </div>

        <div style={{
          display: 'flex', gap: '6px', marginBottom: '36px',
          padding: '6px', borderRadius: '14px',
          background: 'var(--dark3)', border: '1px solid var(--border)',
          width: 'fit-content', flexWrap: 'wrap',
        }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              style={{
                padding: '9px 22px', borderRadius: '10px', border: 'none',
                fontFamily: 'Syne', fontWeight: 700, fontSize: '0.8rem',
                background: activeTab === cat ? 'var(--yellow)' : 'transparent',
                color: activeTab === cat ? 'var(--dark)' : 'var(--gray)',
                cursor: 'pointer',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: '48px',
        }}>
          {filtered.map(skill => (
            <div key={skill.name} style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '0.92rem', color: 'var(--white)' }}>{skill.name}</span>
                <span style={{ fontFamily: 'Inter', fontSize: '0.76rem', fontWeight: 700, color: skill.color }}>{skill.level}%</span>
              </div>
              <div style={{ height: '6px', borderRadius: '100px', background: 'var(--dark4)', overflow: 'hidden' }}>
                <div style={{
                  height: '100%', width: `${skill.level}%`, borderRadius: '100px',
                  background: `linear-gradient(90deg, ${skill.color}, ${skill.color}99)`,
                }} />
              </div>
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 700px) {
            #skills .container > div:nth-of-type(3) { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

export default function Skills() {
  const prefersReduced = useReducedMotion();
  return prefersReduced ? <SkillsStatic /> : <SkillsPinned />;
}
