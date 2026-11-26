import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import lenisInstance from '../lib/lenisInstance';

// Sets up smooth scrolling for the whole page. Disabled under
// prefers-reduced-motion so the browser's native (instant) scroll takes over.
export default function useLenis() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Smooth-scroll in-page #links, clearing the fixed navbar.
      anchors: { offset: -80 },
    });
    lenisRef.current = lenis;
    lenisInstance.current = lenis;
    document.documentElement.classList.add('lenis', 'lenis-smooth');

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisInstance.current = null;
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    };
  }, []);

  return lenisRef;
}
