import { experience } from '../data/data';
import Reveal from './ui/Reveal';

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow"><b>02</b> Experience</p>
          <h2 id="experience-title" className="section-title">Where I&apos;ve worked</h2>
        </Reveal>

        <ol className="jobs">
          {experience.map(job => (
            <Reveal as="li" key={`${job.company}-${job.role}`} className="job">
              <div>
                <p className="job-period">{job.period}</p>
                {job.current && <p className="job-now">Current role</p>}
              </div>
              <div>
                <h3 className="job-role">{job.role}</h3>
                <p className="job-company">{job.company}</p>
                <ul>
                  {job.points.map(p => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
