import { principles, profile, quickFacts } from '../data/portfolio';
import { Asterisk, ArrowUpRight } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const principleTones = ['blush', 'lilac', 'mint'];

export default function About() {
  return (
    <section id="about" className="section section--about">
      <div className="frame">
        <Reveal>
          <SectionHeading
            index="01"
            label="THE BRIEF"
            title="The analyst"
            accent="behind the logs."
            meta="PROFILE / 001"
            tone="lilac"
            description="A security foundation built across network defence, detection, and production engineering — with an eye for what happens between the alerts."
          />
        </Reveal>

        <div className="about-grid">
          <div className="about-copy">
            <Reveal>
              <p className="about-lede">
                Cybersecurity-focused professional with a foundation in{' '}
                <mark className="hl hl--lilac">network security</mark>,{' '}
                <mark className="hl hl--mint">security operations</mark>,{' '}
                <mark className="hl hl--blush">threat detection</mark>,{' '}
                <mark className="hl hl--butter">vulnerability assessment</mark>, and{' '}
                <mark className="hl hl--sky">incident response</mark>, and information security.
                Hands-on exposure through projects involving SIEM monitoring, security event
                analysis, network traffic investigation, and vulnerability assessment using
                industry-relevant tools and frameworks.
              </p>
            </Reveal>

            <Reveal delay={70}>
              <p className="about-outlook">{profile.outlook}</p>
            </Reveal>

            <Reveal delay={110}>
              <aside className="about-note">
                <Asterisk size={18} />
                <p>
                  <strong>Working note</strong> — <em>read broadly, verify narrowly, write it down.</em>{' '}
                  The most useful security work often looks quieter than the alerts suggest.
                </p>
              </aside>
            </Reveal>

            <Reveal delay={150}>
              <div className="focus-block">
                <span className="micro-label">FOCUS AREAS / 04</span>
                <ul className="focus-list">
                  {profile.focus.map((item, index) => (
                    <li key={item} className={`tone-${principleTones[index % principleTones.length]}`}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120} className="about-side">
            <div className="id-card-wrap">
              <article className="id-card">
                <header className="id-card__top">
                  <span>ANALYST ID / MM-001</span>
                  <span>FILE / 001</span>
                </header>

                <div className="id-card__identity">
                  <span className="id-card__monogram" aria-hidden="true">
                    M.
                  </span>
                  <div className="id-card__name">
                    <strong>METHILA M</strong>
                    <span>Cybersecurity Analyst</span>
                  </div>
                </div>

                <dl className="id-card__facts">
                  {quickFacts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <span className="id-card__dots" aria-hidden="true" />
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>

                <footer className="id-card__foot">
                  <span className="id-card__barcode" aria-hidden="true" />
                  <span>VERIFIED / 2026</span>
                </footer>
              </article>

              <span className="id-card__sticker" aria-hidden="true">
                OPEN TO WORK
              </span>

              <a className="id-card__link" href={profile.resume} download={profile.resumeName}>
                Open full résumé <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="principles">
          {principles.map((principle, index) => (
            <Reveal
              key={principle.number}
              delay={index * 90}
              className={`principle principle--${principleTones[index % principleTones.length]}`}
            >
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
