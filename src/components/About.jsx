import { about } from '../data/data';
import Reveal from './ui/Reveal';

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow"><b>04</b> About</p>
          <h2 id="about-title" className="section-title">A bit about me</h2>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-text">
            {about.paragraphs.map(p => <p key={p}>{p}</p>)}
          </Reveal>
          <Reveal as="dl" className="facts" delay={0.08}>
            {about.facts.map(f => (
              <div key={f.label} className="fact">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
