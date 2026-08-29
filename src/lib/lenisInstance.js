// Module-level singleton so any component can trigger a Lenis-smoothed scroll
// without prop-drilling. Populated by useLenis() while it's mounted; null when
// smooth scroll is disabled (prefers-reduced-motion).
const lenisInstance = { current: null };

export default lenisInstance;
