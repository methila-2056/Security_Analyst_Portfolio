import { experience } from '../data/portfolio';
import { ArrowRight } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const tones = ['mint', 'lilac'];

export default function Experience() {
  return (
    <section id="experience" className="section section--experience">
      <div className="frame">
        <Reveal>
          <SectionHeading
            index="02"
            label="FIELD RECORD"
            title="Built in"
            accent="production."
            meta="ROLES / 02"
            tone="mint"
            description="Engineering experience across enterprise data and full-stack product work — shipping features, testing assumptions, and keeping the details honest."
          />
        </Reveal>

        <div className="record-grid">
          {experience.map((job, index) => (
            <Reveal key={job.company} delay={index * 110} className="record-item">
              <article className={`role role--${tones[index % tones.length]}`}>
                <header className="role__top">
                  <span className="role__number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="role__type">{job.type}</span>
                  <span className="role__period">{job.period}</span>
                </header>

                <div className="role__body">
                  <h3>{job.role}</h3>

                  <div className="role__meta">
                    <span className="role__company">{job.company}</span>
                    <span className="role__context">{job.context}</span>
                  </div>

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

        <Reveal className="record-foot">
          <p>Two roles. One through-line: reliable systems and clean execution.</p>
          <a className="chip-link chip-link--arrow" href="#projects">
            Next — case files <ArrowRight size={15} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
