import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX, FiDownload } from 'react-icons/fi';
import ThemeToggle from './layout/ThemeToggle';
import { personalInfo } from '../data/data';

const links = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const els = ids.map(id => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [ids] = useState(() => links.map(l => l.id));
  const active = useActiveSection(ids);
  const menuBtnRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: close on Esc, keep focus inside while open, return focus after.
  useEffect(() => {
    if (!open) return;
    const btn = menuBtnRef.current;
    const first = menuRef.current?.querySelector('a, button');
    first?.focus();

    const onKey = e => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key !== 'Tab' || !menuRef.current) return;
      const items = [btn, ...menuRef.current.querySelectorAll('a, button')];
      const i = items.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
      else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
    };
    const onResize = () => { if (window.innerWidth > 860) setOpen(false); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      btn?.focus();
    };
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled || open ? 'is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label="Pritam Lambade, back to top">
            <img className="brand-mark" src={personalInfo.photo} alt="" width="34" height="34" />
            <span>Pritam Lambade</span>
          </a>

          <nav aria-label="Primary">
            <ul className="nav-links">
              {links.map(l => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="nav-link" aria-current={active === l.id ? 'true' : undefined}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <ThemeToggle />
            <a href={personalInfo.resume} className="btn btn-primary btn-sm nav-resume" download>
              Résumé <FiDownload aria-hidden="true" />
            </a>
            <button
              ref={menuBtnRef}
              type="button"
              className="icon-btn nav-menu-btn"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(o => !o)}
            >
              {open ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            className="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <nav aria-label="Mobile">
              {links.map(l => (
                <a key={l.id} href={`#${l.id}`} className="nav-link" onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              ))}
            </nav>
            <a href={personalInfo.resume} className="btn btn-primary" download onClick={() => setOpen(false)}>
              Download résumé <FiDownload aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
