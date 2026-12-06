import { profile, projects } from '../data/portfolio';
import { ArrowUpRight, Asterisk } from './Icons';
import AssrdPanel from './AssrdPanel';
import PacketPanel from './PacketPanel';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const visuals = {
  assrd: AssrdPanel,
  network: PacketPanel,
};

export default function Projects() {
  return (
    <section id="projects" className="section section--cases">
      <div className="frame">
        <Reveal>
          <SectionHeading
            index="03"
            label="CASE FILES"
            title="Two investigations,"
            accent="one instinct."
            meta="DOSSIER / 02"
            description="Research and lab work where the question mattered more than the tool — what moved, what changed, and what it means."
          />
        </Reveal>

        <div className="case-stack">
          {projects.map((project, index) => {
            const Visual = visuals[project.visual];

            return (
              <Reveal key={project.id} delay={index * 80}>
                <article
                  className={`case-file case-file--${project.accent} ${
                    index % 2 === 1 ? 'is-flipped' : ''
                  }`}
                >
                  <header className="case-file__masthead">
                    <span className="case-file__file">{project.file}</span>
                    <span className="case-file__class">{project.classification}</span>
                    <span className="case-file__period">{project.period}</span>
                  </header>

                  <div className="case-file__body">
                    <div className="case-file__narrative">
                      <div className="case-file__intro">
                        <h3>{project.title}</h3>
                        <p className="case-file__subtitle">{project.subtitle}</p>
                        <p className="case-file__summary">{project.summary}</p>
                      </div>

                      <ul className="case-file__notes">
                        {project.bullets.map((bullet, noteIndex) => (
                          <li key={bullet}>
                            <span aria-hidden="true">{String(noteIndex + 1).padStart(2, '0')}</span>
                            <p>{bullet}</p>
                          </li>
                        ))}
                      </ul>

                      <ul className="case-file__tags" aria-label={`${project.file} tools`}>
                        {project.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>

                      <a className="case-file__cta" href={project.ctaHref}>
                        {project.cta}
                        <ArrowUpRight size={15} />
                      </a>
                    </div>

                    <div className="case-file__visual">
                      <Visual />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="case-index">
          <Asterisk size={18} />
          <p>
            Both projects were built in controlled, authorised environments. The interesting part is
            never the alert — it is the story the evidence tells once the noise settles.
          </p>
          <a href={profile.github} target="_blank" rel="noreferrer">
            More work on GitHub <ArrowUpRight size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
