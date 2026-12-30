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
import Reveal from './Reveal';

const rows = [
  {
    tone: 'sky',
    icon: <Mail size={16} />,
    label: 'Email',
    href: `mailto:${profile.email}`,
    value: profile.email,
    external: false,
  },
  {
    tone: 'lilac',
    icon: <Linkedin size={16} />,
    label: 'LinkedIn',
    href: profile.linkedin,
    value: profile.linkedinLabel,
    external: true,
  },
  {
    tone: 'mint',
    icon: <Github size={16} />,
    label: 'GitHub',
    href: profile.github,
    value: profile.githubLabel,
    external: true,
  },
  {
    tone: 'butter',
    icon: <MapPin size={16} />,
    label: 'Based in',
    href: null,
    value: profile.locationFull,
    external: false,
  },
];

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
          <span className="contact-top__label">
            <b>07</b> [ OPEN CHANNEL ]
          </span>
          <span className="contact-top__rule" aria-hidden="true" />
          <span className="contact-top__status">
            <span className="pulse-dot" aria-hidden="true" /> AVAILABLE FOR WORK
          </span>
          <span className="contact-top__loc">CUDDALORE, IN</span>
        </div>

        <div className="contact-grid">
          <Reveal className="contact-card">
            <span className="contact-card__tape" aria-hidden="true" />
            <p className="contact-card__eyebrow">[ SAY HELLO ]</p>

            <h2>
              Let&rsquo;s compare
              <br />
              <em>notes.</em>
            </h2>

            <p className="contact-card__lede">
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
          </Reveal>

          <Reveal className="contact-side" delay={110}>
            <div className="contact-side__seal">
              <AvailabilitySeal variant="contact" />
            </div>

            <ul className="contact-list" aria-label="Contact details">
              {rows.map((row) => (
                <li className={`contact-row tone-${row.tone}`} key={row.label}>
                  <span className="contact-row__icon" aria-hidden="true">
                    {row.icon}
                  </span>
                  <div className="contact-row__body">
                    <span className="contact-row__label">{row.label}</span>
                    {row.href ? (
                      <a
                        href={row.href}
                        {...(row.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                      >
                        {row.value} <ArrowUpRight size={12} />
                      </a>
                    ) : (
                      <span className="contact-row__plain">{row.value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="contact-side__foot">
              <span>OPEN TO OPPORTUNITIES</span>
              <span>CLASS OF 2027</span>
            </div>
          </Reveal>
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
