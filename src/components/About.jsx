import { principles, profile, quickFacts } from '../data/portfolio';
import { Asterisk, ArrowUpRight } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="section section--brief">
      <div className="frame">
        <Reveal>
          <SectionHeading
            index="01"
            label="THE BRIEF"
            title="The analyst"
            accent="behind the logs."
            meta="PROFILE / 001"
            description="A security foundation built across network defence, detection, and production engineering — with an eye for what happens between the alerts."
          />
        </Reveal>

        <div className="brief-grid">
          <div className="brief-copy">
            <Reveal>
              <p className="brief-lede">{profile.summary}</p>
            </Reveal>

            <Reveal delay={80}>
              <p className="brief-body">{profile.outlook}</p>
            </Reveal>

            <Reveal delay={120}>
              <div className="brief-note">
                <Asterisk size={17} />
                <p>
                  Working note — <em>read broadly, verify narrowly, write it down.</em> The most useful security work
                  often looks quieter than the alerts suggest.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="focus-block">
                <span className="micro-label">FOCUS AREAS / 04</span>
                <ul className="focus-list">
                  {profile.focus.map((item, index) => (
                    <li key={item}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120} className="brief-side">
            <div className="profile-sheet">
              <span className="profile-sheet__back" aria-hidden="true" />
              <div className="profile-sheet__front">
                <div className="profile-sheet__head">
                  <span>SUBJECT FILE</span>
                  <span>MM / 001</span>
                </div>

                <span className="profile-sheet__tag">OPEN TO WORK</span>

                <div className="profile-sheet__identity">
                  <span className="profile-sheet__monogram" aria-hidden="true">
                    M.
                  </span>
                  <div>
                    <strong>METHILA M</strong>
                    <span>Cybersecurity Analyst</span>
                  </div>
                </div>

                <dl className="profile-sheet__facts">
                  {quickFacts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <span className="profile-sheet__dots" aria-hidden="true" />
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="profile-sheet__footer">
                  <span className="profile-sheet__barcode" aria-hidden="true" />
                  <span>VERIFIED / 2026</span>
                </div>
              </div>
            </div>

            <a className="brief-side__link" href={profile.resume} download={profile.resumeName}>
              Open full résumé <ArrowUpRight size={14} />
            </a>
          </Reveal>
        </div>

        <div className="principles">
          {principles.map((principle, index) => (
            <Reveal key={principle.number} delay={index * 90} className="principle">
              <span className="principle__number">{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.copy}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
