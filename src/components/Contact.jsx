import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiLinkedin, FiMail, FiArrowUpRight, FiCopy, FiCheck } from 'react-icons/fi';
import { personalInfo } from '../data/data';

const options = [
  {
    key: 'email',
    icon: <FiMail size={26} />,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: 'var(--yellow)',
    external: false,
  },
  {
    key: 'linkedin',
    icon: <FiLinkedin size={26} />,
    label: 'LinkedIn',
    value: 'Connect with me',
    href: personalInfo.linkedin,
    color: 'var(--cyan)',
    external: true,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable — copy button just won't confirm, mailto link still works.
    }
  };

  return (
    <section id="contact" style={{
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      textAlign: 'center',
    }}>
      {/* Ambient glow */}
      <div style={{
        position: 'absolute', width: '900px', height: '900px',
        borderRadius: '50%', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        background: 'radial-gradient(circle, rgba(255,214,0,0.06) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ maxWidth: '780px', margin: '0 auto' }}
        >
          <span className="section-label" style={{ justifyContent: 'center' }}>Let's Talk</span>

          <h2 style={{
            fontSize: 'clamp(2.6rem, 6vw, 5rem)',
            fontWeight: 800, lineHeight: 1.05,
            letterSpacing: '-0.03em', marginBottom: '24px',
          }}>
            Got a role or a project<br />
            worth <span className="highlight">building</span>?
          </h2>

          <p style={{
            color: 'var(--gray)', fontSize: '1.05rem',
            lineHeight: 1.8, maxWidth: '560px', margin: '0 auto 48px',
          }}>
            I'm currently open to new opportunities across web and mobile.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.5 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '18px',
              maxWidth: '620px',
              margin: '0 auto',
            }}
            className="contact-options"
          >
            {options.map(opt => (
              <div key={opt.key} style={{ position: 'relative' }}>
                <a
                  href={opt.href}
                  target={opt.external ? '_blank' : undefined}
                  rel={opt.external ? 'noreferrer' : undefined}
                  data-cursor-blob="true"
                  data-hover="true"
                  className="card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '18px',
                    padding: '32px 28px',
                    textAlign: 'left',
                    borderColor: opt.color + '25',
                    width: '100%',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = opt.color + '55';
                    e.currentTarget.style.boxShadow = `0 20px 50px ${opt.color}18`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = opt.color + '25';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  
                  <div style={{ paddingRight: opt.key === 'email' ? '30px' : 0 }}>
                    <p style={{
                      fontFamily: 'Inter', fontWeight: 800, fontSize: '0.7rem',
                      letterSpacing: '0.14em', textTransform: 'uppercase',
                      color: opt.color, marginBottom: '8px',
                    }}>
                      {opt.label}
                    </p>
                    <p style={{
                      fontFamily: 'Syne', fontWeight: 700, fontSize: '1rem',
                      color: 'var(--white)', margin: 0, wordBreak: 'break-word',
                      display: 'flex', alignItems: 'center', gap: '6px',
                    }}>
                      {opt.value} <FiArrowUpRight size={16} style={{ color: opt.color, flexShrink: 0 }} />
                    </p>
                  </div>
                </a>

                {/* Copy-to-clipboard — sibling to the link, not nested inside it */}
                {opt.key === 'email' && (
                  <button
                    onClick={handleCopyEmail}
                    data-hover="true"
                    aria-label="Copy email address"
                    style={{
                      position: 'absolute', top: '18px', right: '18px',
                      width: '32px', height: '32px', borderRadius: '9px',
                      border: `1px solid ${copied ? 'var(--green)' : 'var(--border)'}`,
                      background: 'var(--dark4)',
                      color: copied ? 'var(--green)' : 'var(--gray)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'none', transition: 'color 0.2s ease, border-color 0.2s ease',
                    }}
                  >
                    {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
                  </button>
                )}

                <AnimatePresence>
                  {copied && opt.key === 'email' && (
                    <motion.span
                      initial={{ opacity: 0, y: -4, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        position: 'absolute', top: '-14px', right: '14px',
                        padding: '4px 10px', borderRadius: '100px',
                        background: 'var(--green)', color: 'var(--dark)',
                        fontSize: '0.68rem', fontWeight: 800, fontFamily: 'Inter',
                        whiteSpace: 'nowrap', pointerEvents: 'none',
                      }}
                    >
                      Copied!
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 560px) {
          .contact-options { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
