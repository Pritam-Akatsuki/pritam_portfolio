import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import useReducedMotion from '../../hooks/useReducedMotion';

// Wraps a link/button so it pulls toward the cursor within its own bounds.
// Composes with (rather than overrides) any onMouseMove/onMouseLeave passed in via props.
export default function MagneticButton({
  as = 'a', style, children, strength = 0.35,
  onMouseMove: onMouseMoveProp, onMouseLeave: onMouseLeaveProp,
  ...props
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.3 });

  const handleMouseMove = (e) => {
    if (!prefersReduced && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
      y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
    }
    onMouseMoveProp?.(e);
  };

  const handleMouseLeave = (e) => {
    x.set(0);
    y.set(0);
    onMouseLeaveProp?.(e);
  };

  const Component = motion[as] ?? motion.a;

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-hover="true"
      style={{ ...style, x: prefersReduced ? 0 : springX, y: prefersReduced ? 0 : springY, display: 'inline-flex' }}
      {...props}
    >
      {children}
    </Component>
  );
}
