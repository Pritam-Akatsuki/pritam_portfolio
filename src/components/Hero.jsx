import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowDown, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personalInfo, stats } from '../data/data';
import useReducedMotion from '../hooks/useReducedMotion';
import Phone from './illustrations/Phone';
import { JobsScreen, PerksScreen, FoodScreen, CrmScreen, TurfScreen } from './illustrations/screens';

const slides = [
  { key: 'jobs', name: 'Alpha Jobs', Screen: JobsScreen },
  { key: 'perks', name: 'Perks & More', Screen: PerksScreen },
  { key: 'food', name: 'SUCO', Screen: FoodScreen },
  { key: 'crm', name: 'Recally', Screen: CrmScreen },
  { key: 'turf', name: 'TurfBuddie', Screen: TurfScreen },
];

function HeroPhone() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const id = setInterval(() => setI(v => (v + 1) % slides.length), 3600);
    return () => clearInterval(id);
  }, [reduced, paused]);

  // The caption follows the screen that's actually visible, which lags `i`
  // while the outgoing screen animates away.
  const [shown, setShown] = useState(0);
  const { Screen, key } = slides[i];
  const { name } = slides[shown];

  return (
    <div
      className="hero-art"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: 2 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
        style={{ position: 'relative' }}
      >
        <Phone label="Illustrations of apps Pritam has built: Alpha Jobs, Perks & More, SUCO, Recally and TurfBuddie">
          <AnimatePresence mode="wait" initial={false} onExitComplete={() => setShown(i)}>
            <motion.div
              key={key}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
              style={{ position: 'absolute', inset: 0 }}
            >
              <Screen />
            </motion.div>
          </AnimatePresence>
        </Phone>
      </motion.div>
      <span className="hero-art-caption" aria-live="off">{name}: illustration</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <p className="status">
              <span className="status-dot" aria-hidden="true" />
              <span>
                Currently <strong>{personalInfo.current.role}</strong> at <strong>{personalInfo.current.company}</strong>
              </span>
            </p>

            <h1 id="hero-title" className="hero-title">
              I build Flutter apps <span className="soft">people enjoy using,</span>{' '}
              <span className="mark">and ship them.</span>
            </h1>

            <p className="hero-sub">
              I&apos;m Pritam, a Flutter developer from {personalInfo.location.split(',')[0]}, India. For 3+ years I&apos;ve
              taken Android and iOS apps from the first screen to the Play Store and App Store. Before mobile, I built Angular
              and SAP Spartacus storefronts.
            </p>

            <div className="hero-ctas">
              <a href="#work" className="btn btn-primary">
                See my work <FiArrowDown aria-hidden="true" />
              </a>
              <a href={personalInfo.resume} className="btn btn-ghost" download>
                Download résumé <FiDownload aria-hidden="true" />
              </a>
            </div>

            <div className="hero-social">
              <a className="icon-btn" href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FiGithub size={17} />
              </a>
              <a className="icon-btn" href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FiLinkedin size={17} />
              </a>
              <a className="icon-btn" href={`mailto:${personalInfo.email}`} aria-label="Email">
                <FiMail size={17} />
              </a>
            </div>
          </motion.div>

          <HeroPhone />
        </div>

        <dl className="stats">
          {stats.map(s => (
            <div className="stat" key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label" aria-hidden="true">{s.label}</div>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
