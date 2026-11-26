import { useState } from 'react';
import { FiCheck, FiCopy, FiDownload, FiGithub, FiLinkedin, FiPhone } from 'react-icons/fi';
import { personalInfo } from '../data/data';
import Reveal from './ui/Reveal';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <p className="eyebrow"><b>05</b> Contact</p>
          <h2 id="contact-title" className="contact-title">Have an app in mind? Let&apos;s talk.</h2>
          <p className="contact-lede">
            I&apos;m open to Flutter and frontend roles and interesting freelance projects. The fastest way to reach me is email.
          </p>

          <div className="contact-email">
            <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            <button type="button" className="copy-btn" onClick={copyEmail}>
              {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
          </div>

          <div className="contact-links">
            <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`}><FiPhone aria-hidden="true" /> {personalInfo.phone}</a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn</a>
            <a href={personalInfo.github} target="_blank" rel="noreferrer"><FiGithub aria-hidden="true" /> GitHub</a>
            <a href={personalInfo.resume} download><FiDownload aria-hidden="true" /> Résumé (PDF)</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
