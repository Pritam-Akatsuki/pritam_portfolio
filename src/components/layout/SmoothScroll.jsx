import useLenis from '../../hooks/useLenis';

// Mount once near the root — owns the Lenis smooth-scroll instance for the page.
export default function SmoothScroll() {
  useLenis();
  return null;
}
