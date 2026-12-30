import { education } from '../data/portfolio';
import { Asterisk, MapPin } from './Icons';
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
  const [featured, ...schools] = education;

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
            tone="peach"
            description="A computer science foundation, built steadily — the theory underneath the tooling."
          />
        </Reveal>

        <div className="edu-grid">
          <div className="edu-main">
            <Reveal>
              <article className="edu-feature">
                <div className="edu-feature__top">
                  <span className="edu-badge">{featured.shortDegree}</span>
                  <span className="edu-feature__period">{featured.period ?? 'Completed'}</span>
                </div>

                <div className="edu-feature__body">
                  <div>
                    <h3>{featured.degree}</h3>
                    <p className="edu-feature__school">{featured.institution}</p>
                    <div className="edu-feature__meta">
                      <span>
                        <MapPin size={14} /> {featured.location}
                      </span>
                      <span>CLASS OF 2027</span>
                    </div>
                  </div>

                  <div className="edu-score edu-score--featured">
                    <strong>
                      {featured.score}
                      <span>{featured.scoreSuffix}</span>
                    </strong>
                    <span>{featured.scoreLabel}</span>
                  </div>
                </div>
              </article>
            </Reveal>

            <div className="edu-minors">
              {schools.map((school, index) => (
                <Reveal key={school.degree} delay={index * 80}>
                  <article className={`edu-card edu-card--${index === 0 ? 'mint' : 'blush'}`}>
                    <div className="edu-card__top">
                      <span className="edu-badge">{school.shortDegree}</span>
                      <span>{school.period ?? 'Completed'}</span>
                    </div>

                    <h3>{school.degree}</h3>
                    <p className="edu-card__school">{school.institution}</p>

                    <div className="edu-card__foot">
                      <span className="edu-card__loc">{school.location}</span>
                      <div className="edu-score edu-score--small">
                        <strong>
                          {school.score}
                          <span>{school.scoreSuffix}</span>
                        </strong>
                        <span>{school.scoreLabel}</span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="edu-transcript tone-lilac" delay={140}>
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
              <span className="edu-transcript__place">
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
