import { profile } from '../data/portfolio';
import { ArrowDown, ArrowUpRight } from './Icons';
import AvailabilitySeal from './AvailabilitySeal';
import Reveal from './Reveal';
import SignalBoard from './SignalBoard';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <span className="hero__watermark" aria-hidden="true">
        M.
      </span>
      <span className="hero__orbit" aria-hidden="true" />
      <span className="hero__cross" aria-hidden="true">
        +
      </span>

      <div className="frame hero__grid">
        <div className="hero__copy">
          <Reveal delay={30}>
            <div className="hero__slug">
              <span className="hero__status">
                <span className="pulse-dot" aria-hidden="true" />
                OPEN TO OPPORTUNITIES
              </span>
              <span className="hero__slug-rule" aria-hidden="true" />
              <span>CYBERSECURITY ANALYST</span>
              <span className="hero__slug-loc">CUDDALORE, IN</span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="hero__title" id="hero-title">
              <span>Methila</span>
              <em>M.</em>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="hero__statement">
              Quiet signals.
              <br />
              <em>Decisive defense.</em>
            </p>
          </Reveal>

          <Reveal delay={210}>
            <p className="hero__intro">{profile.intro}</p>
          </Reveal>

          <Reveal delay={270}>
            <div className="hero__actions">
              <a className="btn btn--solid" href="#projects">
                Review case files <ArrowUpRight size={16} />
              </a>
              <a className="btn btn--line" href={profile.resume} download={profile.resumeName}>
                Download résumé <ArrowDown size={15} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={330}>
            <div className="hero__connect">
              <span className="hero__connect-label">ELSEWHERE</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={12} />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={12} />
              </a>
              <a href={`mailto:${profile.email}`}>
                Email <ArrowUpRight size={12} />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="hero__stage">
          <div className="hero__stage-note">
            <span>FIG. 01 / DETECTION SURFACE</span>
            <span>SIMULATED SIGNAL</span>
          </div>

          <Reveal delay={260} className="hero__board">
            <SignalBoard />
          </Reveal>

          <div className="hero__seal">
            <AvailabilitySeal variant="hero" />
          </div>
        </div>
      </div>

      <div className="frame hero__footer">
        <span className="hero__foot-note">PORTFOLIO / VOL. 01 — 2026</span>
        <a className="hero__scroll" href="#about">
          Scroll to review <span className="hero__scroll-arrow" aria-hidden="true">↓</span>
        </a>
        <span className="hero__foot-note hero__foot-note--coords">11.75° N / 79.77° E</span>
      </div>
    </section>
  );
}
