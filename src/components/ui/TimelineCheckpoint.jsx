import { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import lenisInstance from '../../lib/lenisInstance';

// One stop on the journey timeline. Auto-activates when scrolled near the
// vertical center of the viewport; clicking activates it too and smooth-scrolls it there.
export default function TimelineCheckpoint({ exp, index, isActive, onActivate }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });

  useEffect(() => {
    if (inView) onActivate(exp.id);
  }, [inView, exp.id, onActivate]);

  const handleClick = () => {
    onActivate(exp.id);
    const el = ref.current;
    if (!el) return;
    if (lenisInstance.current) {
      lenisInstance.current.scrollTo(el, { offset: -140, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const isPresent = exp.duration.toLowerCase().includes('present');

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      style={{ marginBottom: '20px', position: 'relative' }}
    >
      {/* Checkpoint marker */}
      <div style={{
        position: 'absolute',
        left: 'calc(-1 * clamp(24px, 4vw, 44px))',
        top: '24px',
        width: '12px',
        height: '12px',
        borderRadius: '50%',
        background: isActive ? exp.color : 'var(--dark3)',
        border: `2px solid ${isActive ? exp.color : 'var(--border)'}`,
        transform: 'translateX(-5px)',
        transition: 'all 0.25s ease',
        boxShadow: isActive ? `0 0 0 6px ${exp.color}22` : 'none',
        zIndex: 1,
      }} />

      {/* Card */}
      <div
        onClick={handleClick}
        style={{
          borderRadius: '16px',
          border: `1px solid ${isActive ? exp.color + '35' : 'var(--border)'}`,
          background: 'var(--dark3)',
          padding: '24px 28px',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'pointer',
          transition: 'border-color 0.25s ease',
        }}
      >
        {/* Top accent bar */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
          background: `linear-gradient(90deg, ${exp.color}, transparent)`,
          opacity: isActive ? 1 : 0,
          transition: 'opacity 0.25s ease',
        }} />

        {/* Card header */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap',
        }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <span style={{
                fontFamily: 'Inter', fontWeight: 800, fontSize: '0.68rem',
                letterSpacing: '0.14em', textTransform: 'uppercase',
                color: exp.color,
              }}>
                Stop {String(index + 1).padStart(2, '0')}
              </span>
              {isPresent && (
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '5px',
                  fontSize: '0.66rem', fontWeight: 700, color: 'var(--green)',
                  letterSpacing: '0.06em', textTransform: 'uppercase',
                }}>
                  <span style={{
                    width: '6px', height: '6px', borderRadius: '50%',
                    background: 'var(--green)', animation: 'pulse-glow 1.8s infinite',
                  }} />
                  You are here
                </span>
              )}
            </div>

            <div style={{
              display: 'flex', alignItems: 'center',
              gap: '10px', flexWrap: 'wrap', marginBottom: '6px',
            }}>
              <h3 style={{
                fontFamily: 'Inter', fontWeight: 800,
                fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
                margin: 0, color: 'var(--white)',
              }}>
                {exp.role}
              </h3>
              <span style={{
                fontSize: '0.7rem', fontWeight: 700, fontFamily: 'Inter',
                padding: '3px 12px', borderRadius: '100px',
                background: exp.color + '18', color: exp.color,
                whiteSpace: 'nowrap',
              }}>
                {exp.type}
              </span>
            </div>
            <p style={{
              color: exp.color, fontFamily: 'Inter',
              fontWeight: 600, fontSize: '0.85rem', margin: '0 0 4px',
            }}>
              {exp.company}
            </p>
            <p style={{ color: 'var(--gray)', fontSize: '0.78rem', margin: 0 }}>
              {exp.location} · {exp.duration}
            </p>
          </div>

          {/* Chevron */}
          <div style={{
            width: '28px', height: '28px', borderRadius: '50%',
            border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, marginTop: '2px',
            transition: 'all 0.25s ease',
            background: isActive ? exp.color + '18' : 'transparent',
            borderColor: isActive ? exp.color + '50' : 'var(--border)',
          }}>
            <svg
              width="12" height="12" viewBox="0 0 12 12" fill="none"
              style={{
                transition: 'transform 0.25s ease',
                transform: isActive ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            >
              <path
                d="M2 4L6 8L10 4"
                stroke={isActive ? exp.color : 'var(--gray)'}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Expandable points */}
        <AnimatePresence initial={false}>
          {isActive && (
            <motion.div
              key="points"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{
                borderTop: `1px solid ${exp.color}20`,
                marginTop: '20px', paddingTop: '20px',
                display: 'flex', flexDirection: 'column', gap: '14px',
              }}>
                {exp.points.map((pt, j) => (
                  <motion.div
                    key={j}
                    initial={{ x: 10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: j * 0.06 }}
                    style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}
                  >
                    <span style={{
                      width: '20px', height: '20px', borderRadius: '50%',
                      background: exp.color + '18',
                      border: `1px solid ${exp.color}45`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0, marginTop: '2px',
                    }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: exp.color }} />
                    </span>
                    <p style={{ color: 'var(--white-soft)', lineHeight: 1.75, fontSize: '0.92rem', margin: 0 }}>
                      {pt}
                    </p>
                  </motion.div>
                ))}

                {exp.skills?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
                    {exp.skills.map(skill => (
                      <span key={skill} style={{
                        padding: '5px 14px', borderRadius: '100px',
                        background: exp.color + '12', color: exp.color,
                        fontSize: '0.74rem', fontFamily: 'Syne', fontWeight: 700,
                        border: `1px solid ${exp.color}28`,
                      }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
