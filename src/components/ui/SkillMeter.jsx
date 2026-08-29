import { motion } from 'framer-motion';

// Proficiency bar that fills in on mount (transform-only, no width reflow),
// staggered by index. Mounts fresh each time its category becomes active.
export default function SkillMeter({ skill, index = 0 }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
        <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '0.92rem', color: 'var(--white)' }}>
          {skill.name}
        </span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.15 + index * 0.05 }}
          style={{ fontFamily: 'Inter', fontSize: '0.76rem', fontWeight: 700, color: skill.color }}
        >
          {skill.level}%
        </motion.span>
      </div>
      <div style={{
        height: '6px', borderRadius: '100px',
        background: 'var(--dark4)', overflow: 'hidden',
      }}>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: skill.level / 100 }}
          transition={{ duration: 0.6, delay: index * 0.05, ease: 'easeOut' }}
          style={{
            height: '100%', width: '100%',
            borderRadius: '100px',
            transformOrigin: '0% 50%',
            background: `linear-gradient(90deg, ${skill.color}, ${skill.color}99)`,
            boxShadow: `0 0 10px ${skill.color}55`,
            willChange: 'transform',
          }}
        />
      </div>
    </div>
  );
}
