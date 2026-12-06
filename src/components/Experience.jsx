import { experience } from '../data/portfolio';
import { ArrowRight } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="section section--record">
      <div className="frame">
        <Reveal>
          <SectionHeading
            index="02"
            label="FIELD RECORD"
            title="Built in"
            accent="production."
            meta="ROLES / 02"
            description="Engineering experience across enterprise data and full-stack product work — shipping features, testing assumptions, and keeping the details honest."
          />
        </Reveal>

        <div className="record-list">
          {experience.map((job, index) => (
            <Reveal key={job.company} delay={index * 100}>
              <article className="role">
                <div className="role__side">
                  <span className="role__number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="role__period">{job.period}</span>
                  <span className="role__type">{job.type}</span>
                </div>

                <div className="role__content">
                  <header className="role__head">
                    <div>
                      <h3>{job.role}</h3>
                      <p className="role__company">{job.company}</p>
                    </div>
                    <span className="role__context">{job.context}</span>
                  </header>

                  <p className="role__summary">{job.summary}</p>

                  <ul className="role__bullets">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <ul className="role__tags" aria-label={`${job.company} technologies`}>
                    {job.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="record-foot">
          <p>Two roles. One through-line: reliable systems and clean execution.</p>
          <a href="#projects">
            Next — case files <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
