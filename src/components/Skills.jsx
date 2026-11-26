import { skillGroups } from '../data/data';
import Reveal from './ui/Reveal';

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow"><b>03</b> Skills</p>
          <h2 id="skills-title" className="section-title">My toolbox</h2>
          <p className="section-lede">
            No percentage bars. Everything here has been used in a real project above.
          </p>
        </Reveal>

        <Reveal className="skills-grid">
          {skillGroups.map(g => (
            <div key={g.title} className="skill-group">
              <h3>{g.title}</h3>
              <p className="note">{g.note}</p>
              <ul className="chip-row">
                {g.items.map(s => <li key={s} className="chip">{s}</li>)}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
