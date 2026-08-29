import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { projects } from '../data/data';
import ProjectCard from './ui/ProjectCard';

const filters = [
  { key: 'all', label: 'All' },
  { key: 'web', label: 'Web' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'commerce', label: 'Commerce' },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const scrollerRef = useRef(null);

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.platform === activeFilter);

  const updateScrollButtons = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  // Vertical mouse-wheel scrolls the horizontal strip; trackpad horizontal swipe
  // and touch-drag already work natively via overflow-x.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('scroll', updateScrollButtons, { passive: true });
    updateScrollButtons();

    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('scroll', updateScrollButtons);
    };
  }, [activeFilter]);

  const scrollByCard = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector('.project-scroll-card');
    const step = (card?.offsetWidth ?? el.clientWidth * 0.85) + 24;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleFilterChange = (key) => {
    setActiveFilter(key);
    scrollerRef.current?.scrollTo({ left: 0, behavior: 'auto' });
  };

  return (
    <section id="projects">
      <div className="container" style={{ maxWidth: 'none' }}>
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}
        >
          <div>
            <span className="section-label">What I've Worked On</span>
            <h2 className="section-title" style={{ marginBottom: '10px' }}>
              Featured <span className="highlight">Projects</span>
            </h2>
            <p style={{ color: 'var(--gray)', fontSize: '0.92rem', maxWidth: '480px' }}>
              Scroll, swipe, or use the arrows — every case study is right here on the card.
            </p>
          </div>
          <a
            href="https://github.com/Pritam-Akatsuki"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
            style={{ fontSize: '0.82rem', padding: '12px 24px' }}
          >
            <FiGithub size={16} /> All on GitHub
          </a>
        </motion.div>

        {/* Filter bar + nav arrows */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '16px', marginBottom: '28px',
        }}>
          <div style={{
            display: 'flex', gap: '6px',
            padding: '6px', borderRadius: '14px',
            background: 'var(--dark3)', border: '1px solid var(--border)',
            width: 'fit-content', flexWrap: 'wrap', position: 'relative',
          }}>
            {filters.map(f => (
              <button
                key={f.key}
                onClick={() => handleFilterChange(f.key)}
                data-hover="true"
                style={{
                  position: 'relative',
                  padding: '9px 22px', borderRadius: '10px',
                  border: 'none', cursor: 'none',
                  fontFamily: 'Syne', fontWeight: 700, fontSize: '0.8rem',
                  letterSpacing: '0.03em',
                  color: activeFilter === f.key ? 'var(--dark)' : 'var(--gray)',
                  background: 'transparent',
                  transition: 'color 0.25s ease',
                }}
              >
                {activeFilter === f.key && (
                  <motion.span
                    layoutId="active-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    style={{
                      position: 'absolute', inset: 0,
                      background: 'var(--yellow)', borderRadius: '10px',
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{f.label}</span>
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollPrev}
              data-hover="true"
              aria-label="Previous project"
              style={navButtonStyle(canScrollPrev)}
            >
              <FiChevronLeft size={18} />
            </button>
            <button
              onClick={() => scrollByCard(1)}
              disabled={!canScrollNext}
              data-hover="true"
              aria-label="Next project"
              style={navButtonStyle(canScrollNext)}
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Horizontal scroller */}
        <div
          ref={scrollerRef}
          className="projects-scroller"
          style={{
            display: 'flex',
            gap: '24px',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            paddingBottom: '16px',
            paddingLeft: 'clamp(20px, 5vw, 48px)',
            paddingRight: 'clamp(20px, 5vw, 48px)',
            marginLeft: 'clamp(-20px, -5vw, -48px)',
            marginRight: 'clamp(-20px, -5vw, -48px)',
          }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map(project => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.25 }}
                style={{
                  flex: '0 0 auto',
                  width: 'min(760px, 88vw)',
                  scrollSnapAlign: 'start',
                }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        .projects-scroller::-webkit-scrollbar { height: 5px; }
        .projects-scroller::-webkit-scrollbar-track { background: transparent; }
        .projects-scroller::-webkit-scrollbar-thumb { background: var(--border-yellow); border-radius: 4px; }
        @media (max-width: 640px) {
          .project-card-body { flex-direction: column !important; align-items: center !important; }
          .project-case-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function navButtonStyle(enabled) {
  return {
    width: '44px', height: '44px', borderRadius: '50%',
    border: '1px solid var(--border)',
    background: 'var(--dark3)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: enabled ? 'var(--white)' : 'var(--gray-light)',
    cursor: enabled ? 'none' : 'default',
    opacity: enabled ? 1 : 0.4,
    transition: 'opacity 0.2s ease, border-color 0.2s ease',
    flexShrink: 0,
  };
}
