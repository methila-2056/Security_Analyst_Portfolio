import { education } from '../data/portfolio';
import { Asterisk } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const coursework = [
  'Computer Networks',
  'Operating Systems',
  'Database Management Systems',
  'Data Structures',
  'Programming Fundamentals',
];

export default function Education() {
  return (
    <section id="education" className="section section--education">
      <div className="frame">
        <Reveal>
          <SectionHeading
            index="06"
            label="EDUCATION"
            title="The ground"
            accent="floor."
            meta="RECORD / 03"
            description="A computer science foundation, built steadily — the theory underneath the tooling."
          />
        </Reveal>

        <div className="edu-grid">
          <div className="edu-timeline">
            {education.map((school, index) => (
              <Reveal key={school.degree} delay={index * 70}>
                <article className={`edu-entry ${school.featured ? 'is-featured' : ''}`}>
                  <span className="edu-entry__marker" aria-hidden="true" />

                  <div className="edu-entry__content">
                    <span className="edu-entry__type">{school.shortDegree}</span>
                    <h3>{school.degree}</h3>
                    <p className="edu-entry__school">{school.institution}</p>
                    <div className="edu-entry__meta">
                      <span>{school.location}</span>
                      <span>{school.period ?? 'Completed'}</span>
                    </div>
                  </div>

                  <div className="edu-entry__score">
                    <strong>
                      {school.score}
                      <span>{school.scoreSuffix}</span>
                    </strong>
                    <span>{school.scoreLabel}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="edu-transcript" delay={140}>
            <div className="edu-transcript__head">
              <span>ACADEMIC RECORD</span>
              <span>MM / 2027</span>
            </div>

            <span className="edu-transcript__label">CURRENT CGPA</span>
            <p className="edu-transcript__big">
              8.91<span>/10</span>
            </p>

            <p className="edu-transcript__copy">
              Coursework that keeps the security work grounded: how networks behave, how systems fail,
              and how to reason about both.
            </p>

            <ul className="edu-transcript__courses" aria-label="Core coursework">
              {coursework.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>

            <div className="edu-transcript__foot">
              <span className="edu-transcript__seal" aria-hidden="true">
                RGCE&amp;T
              </span>
              <span>
                PUDUCHERRY, IN
                <br />
                CLASS OF 2027
              </span>
              <Asterisk size={18} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
