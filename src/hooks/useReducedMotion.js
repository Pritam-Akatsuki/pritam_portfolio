import { useReducedMotion as useFramerReducedMotion } from 'framer-motion';

// Thin wrapper so every section imports reduced-motion gating from one place.
export default function useReducedMotion() {
  return useFramerReducedMotion();
}
