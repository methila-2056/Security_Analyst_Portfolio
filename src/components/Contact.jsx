import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolio';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from './Icons';
import AvailabilitySeal from './AvailabilitySeal';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const field = document.createElement('textarea');
      field.value = profile.email;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    }

    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="contact" className="section section--contact">
      <div className="frame">
        <div className="contact-top">
          <span className="micro-label">07 / OPEN CHANNEL</span>
          <span className="contact-top__status">
            <span className="pulse-dot" aria-hidden="true" /> AVAILABLE FOR WORK
          </span>
          <span className="contact-top__loc">CUDDALORE, IN</span>
        </div>

        <div className="contact-grid">
          <div className="contact-copy">
            <h2>
              Let&rsquo;s compare
              <br />
              <em>notes.</em>
            </h2>

            <p className="contact-copy__lede">
              Open to cybersecurity analyst roles, SOC teams, and security work that rewards patience
              and precision. If you are building something that needs a careful pair of eyes, my inbox
              is open.
            </p>

            <div className="contact-email">
              <a href={`mailto:${profile.email}`} className="contact-email__link">
                {profile.email}
                <ArrowUpRight size={22} />
              </a>
              <button type="button" className="contact-email__copy" onClick={copyEmail}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>

            <div className="contact-actions">
              <a className="btn btn--solid" href={profile.resume} download={profile.resumeName}>
                Download résumé <ArrowDown size={15} />
              </a>
              <span className="contact-actions__note">PDF · One page · Updated 2026</span>
            </div>
          </div>

          <aside className="contact-panel" aria-label="Contact details">
            <div className="contact-panel__seal">
              <AvailabilitySeal variant="contact" />
            </div>

            <dl className="contact-list">
              <div>
                <dt>
                  <Mail size={15} /> Email
                </dt>
                <dd>
                  <a href={`mailto:${profile.email}`}>
                    {profile.email} <ArrowUpRight size={13} />
                  </a>
                </dd>
              </div>

              <div>
                <dt>
                  <Linkedin size={15} /> LinkedIn
                </dt>
                <dd>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    {profile.linkedinLabel} <ArrowUpRight size={13} />
                  </a>
                </dd>
              </div>

              <div>
                <dt>
                  <Github size={15} /> GitHub
                </dt>
                <dd>
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    {profile.githubLabel} <ArrowUpRight size={13} />
                  </a>
                </dd>
              </div>

              <div>
                <dt>
                  <MapPin size={15} /> Based in
                </dt>
                <dd>
                  <span>{profile.locationFull}</span>
                </dd>
              </div>
            </dl>

            <div className="contact-panel__foot">
              <span>OPEN TO OPPORTUNITIES</span>
              <span>CLASS OF 2027</span>
            </div>
          </aside>
        </div>

        <div className="contact-end">
          <span>END OF FILE / METHILA M</span>
          <span className="contact-end__rule" aria-hidden="true" />
          <span>2026</span>
        </div>
      </div>
    </section>
  );
}
