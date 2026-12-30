import { profile } from '../data/portfolio';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from './Icons';
import AvailabilitySeal from './AvailabilitySeal';
import Reveal from './Reveal';
import SignalBoard from './SignalBoard';
import StatsBand from './StatsBand';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <span className="hero__spark hero__spark--a" aria-hidden="true">
        ✦
      </span>
      <span className="hero__spark hero__spark--b" aria-hidden="true">
        +
      </span>

      <div className="frame hero__inner">
        <Reveal delay={20}>
          <div className="hero__meta">
            <span className="hero__status">
              <span className="pulse-dot" aria-hidden="true" />
              OPEN TO OPPORTUNITIES
            </span>
            <span className="hero__tag">[ CYBERSECURITY ANALYST ]</span>
            <span className="hero__loc">CUDDALORE, IN · 11.75°N 79.77°E</span>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <h1 className="hero__title" id="hero-title">
            <span className="hero__name">Methila</span>
            <span className="hero__initial">M.</span>
          </h1>
        </Reveal>

        <div className="hero__body">
          <div className="hero__copy">
            <Reveal delay={110}>
              <p className="hero__statement">
                Quiet signals.
                <br />
                <em>Decisive defense.</em>
              </p>
            </Reveal>

            <Reveal delay={160}>
              <p className="hero__intro">
                I work on the <mark className="hl hl--blush">defensive side</mark> of security — reading
                the noise, <mark className="hl hl--lilac">finding the signal</mark>, and making systems
                harder to break.
              </p>
            </Reveal>

            <Reveal delay={210}>
              <div className="hero__actions">
                <a className="btn btn--solid" href="#projects">
                  Review case files <ArrowUpRight size={16} />
                </a>
                <a className="btn btn--ghost" href={profile.resume} download={profile.resumeName}>
                  Download résumé <ArrowDown size={15} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={260}>
              <div className="hero__connect">
                <span className="micro-label">FIND ME</span>
                <div className="hero__links">
                  <a className="chip-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                    <Linkedin size={14} /> LinkedIn
                  </a>
                  <a className="chip-link" href={profile.github} target="_blank" rel="noreferrer">
                    <Github size={14} /> GitHub
                  </a>
                  <a className="chip-link" href={`mailto:${profile.email}`}>
                    <Mail size={14} /> Email
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="hero__stage">
            <div className="hero__stage-head">
              <span>FIG. 01 / DETECTION SURFACE</span>
              <span>SIMULATED SIGNAL</span>
            </div>

            <Reveal delay={220} className="hero__board">
              <span className="hero__stage-sheet" aria-hidden="true" />
              <SignalBoard />
              <span className="hero__sticker hero__sticker--top" aria-hidden="true">
                [ SOC // ACTIVE ]
              </span>
              <span className="hero__sticker hero__sticker--bottom" aria-hidden="true">
                MITRE ATT&amp;CK
              </span>
            </Reveal>

            <div className="hero__seal">
              <AvailabilitySeal variant="hero" />
            </div>
          </div>
        </div>

        <Reveal delay={140}>
          <StatsBand />
        </Reveal>
      </div>

      <div className="frame hero__foot">
        <a className="hero__scroll" href="#about">
          Scroll to explore <span aria-hidden="true">↓</span>
        </a>
        <span className="hero__foot-note">QUIET SIGNALS / DECISIVE DEFENSE</span>
      </div>
    </section>
  );
}
