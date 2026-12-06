import { navLinks, profile } from '../data/portfolio';
import { ArrowUp, ArrowUpRight } from './Icons';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="frame">
        <div className="footer-main">
          <a className="footer-brand" href="#top">
            <span className="footer-brand__monogram" aria-hidden="true">
              M.
            </span>
            <span className="footer-brand__copy">
              <strong>METHILA M</strong>
              <small>CYBERSECURITY ANALYST</small>
            </span>
          </a>

          <p className="footer-note">
            Quiet signals.
            <br />
            <em>Decisive defense.</em>
          </p>

          <nav className="footer-nav" aria-label="Footer navigation">
            <ul>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>
                    <span>{link.index}</span>
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#top">
                  <span>08</span>
                  Top
                  <ArrowUp size={13} />
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer-base">
          <span>© 2026 METHILA M</span>
          <span>PORTFOLIO / VOL. 01</span>
          <a href={`mailto:${profile.email}`}>
            {profile.email} <ArrowUpRight size={12} />
          </a>
          <span>BUILT WITH INTENT</span>
        </div>
      </div>
    </footer>
  );
}
