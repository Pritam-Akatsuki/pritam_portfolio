import { projects, otherProjects } from '../data/data';
import Phone from './illustrations/Phone';
import { screens } from './illustrations/screenMap';
import Reveal from './ui/Reveal';

const MAX_POINTS = 5;

function ProjectCard({ project }) {
  const Screen = screens[project.screen];

  return (
    <Reveal as="article" className="project" aria-labelledby={`${project.id}-title`}>
      <div className={`project-art tint-${project.tint}`}>
        <Phone label={`Illustration of the ${project.name} app's main screen`}>
          <Screen />
        </Phone>
      </div>

      <div className="project-body">
        <h3 id={`${project.id}-title`} className="project-name">{project.name}</h3>
        <p className="project-kind">{project.kind}</p>
        <ul className="project-points">
          {project.highlights.slice(0, MAX_POINTS).map(p => <li key={p}>{p}</li>)}
        </ul>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow"><b>01</b> Selected work</p>
          <h2 id="work-title" className="section-title">Apps I&apos;ve built for Android &amp; iOS</h2>
          <p className="section-lede">
            Five Flutter apps across hiring, benefits, food, sales and sports.
          </p>
        </Reveal>

        <div className="work-list">
          {projects.map(p => <ProjectCard key={p.id} project={p} />)}
        </div>

        <Reveal className="other-head">
          <h3>Other work</h3>
          <span className="eyebrow">Web &amp; earlier projects</span>
        </Reveal>
        <div className="other-grid">
          {otherProjects.map((p, i) => (
            <Reveal as="article" key={p.name} className="other-card" delay={i * 0.06}>
              <h4>{p.name}</h4>
              <p className="kind">{p.kind}</p>
              <p>{p.description}</p>
              <ul className="chip-row" aria-label="Tech stack">
                {p.stack.map(s => <li key={s} className="chip">{s}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
