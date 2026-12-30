import { achievements, certifications } from '../data/portfolio';
import { Asterisk } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Credentials() {
  return (
    <section id="credentials" className="section section--credentials">
      <div className="frame">
        <Reveal>
          <SectionHeading
            index="05"
            label="CREDENTIALS"
            title="The paper"
            accent="trail."
            meta="APPENDIX / 04"
            tone="sky"
            description="Simulations, teams, and the small proofs that the fundamentals are not just theoretical."
          />
        </Reveal>

        <div className="cred-grid">
          <div className="cert-list">
            {certifications.map((cert, index) => (
              <Reveal key={cert.title} delay={index * 90}>
                <article className={`cert-card cert-card--${index === 0 ? 'sky' : 'blush'}`}>
                  <div className="cert-card__head">
                    <span className="cert-card__kind">{cert.kind}</span>
                    <span className="cert-card__no">CERT / {String(index + 1).padStart(2, '0')}</span>
                  </div>

                  <div className="cert-card__body">
                    <h3>{cert.title}</h3>
                    <div className="cert-card__issuer">
                      <span>Issued by</span>
                      <strong>{cert.issuer}</strong>
                    </div>
                  </div>

                  <div className="cert-card__foot">
                    <span>{cert.date}</span>
                    <span className="cert-card__stamp" aria-hidden="true">
                      VERIFIED
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="honor-panel tone-lilac" delay={140}>
            <div className="honor-panel__head">
              <span className="micro-label">HONOURS / 02</span>
              <Asterisk size={20} />
            </div>

            <ol className="honor-list">
              {achievements.map((item, index) => (
                <li className="honor" key={item.title}>
                  <span className="honor__index">{String(index + 1).padStart(2, '0')}</span>
                  <div className="honor__body">
                    <span className="honor__kind">{item.kind}</span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                  <span className="honor__date">{item.date}</span>
                </li>
              ))}
            </ol>

            <p className="honor-panel__note">
              The through-line: lead from the front, keep the documentation clean, and leave the credit
              shared.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
