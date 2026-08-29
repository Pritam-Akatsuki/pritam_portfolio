import { motion, useScroll, useSpring } from 'framer-motion';
import useReducedMotion from '../../hooks/useReducedMotion';

// Thin line under the navbar that fills 0→100% with overall page scroll progress.
export default function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '2px',
        transformOrigin: '0% 50%',
        scaleX: prefersReduced ? scrollYProgress : scaleX,
        background: 'linear-gradient(90deg, var(--yellow), var(--orange))',
        pointerEvents: 'none',
      }}
    />
  );
}
