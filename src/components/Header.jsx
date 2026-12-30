import { useEffect, useRef, useState } from 'react';
import { navLinks, profile } from '../data/portfolio';
import { ArrowDown, ArrowUpRight, Close, Github, Linkedin, Mail, Menu } from './Icons';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const closeRef = useRef(null);
  const drawerRef = useRef(null);
  const focusTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 22);

      const probe = window.scrollY + Math.min(window.innerHeight * 0.34, 320);
      let current = '';

      for (const link of navLinks) {
        const section = document.getElementById(link.id);
        if (!section) continue;
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = link.id;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 90) {
        current = 'contact';
      }

      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const main = document.getElementById('main');
    const footer = document.querySelector('.site-footer');
    const toTop = document.querySelector('.back-to-top');
    const masthead = document.querySelector('.masthead');
    const skipLink = document.querySelector('.skip-link');
    const timer = window.setTimeout(() => closeRef.current?.focus(), 90);

    document.body.style.overflow = 'hidden';
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');
    toTop?.setAttribute('inert', '');
    masthead?.setAttribute('inert', '');
    skipLink?.setAttribute('inert', '');

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = drawerRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
      toTop?.removeAttribute('inert');
      masthead?.removeAttribute('inert');
      skipLink?.removeAttribute('inert');
      toggleRef.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1180) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => () => window.clearTimeout(focusTimer.current), []);

  const closeDrawer = () => setOpen(false);

  const navigateFromDrawer = (id) => {
    setOpen(false);
    window.clearTimeout(focusTimer.current);
    focusTimer.current = window.setTimeout(() => {
      const section = document.getElementById(id);
      const target = section?.querySelector('h1, h2, h3') ?? section;
      if (!target) return;

      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
    }, 600);
  };

  return (
    <>
      <header className={`masthead ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="frame masthead__frame">
          <div className="masthead__dock">
            <nav className="desktop-nav" aria-label="Primary navigation">
              <ul>
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      className={active === link.id ? 'is-active' : ''}
                      href={`#${link.id}`}
                      aria-current={active === link.id ? 'true' : undefined}
                    >
                      <span className="desktop-nav__num" aria-hidden="true">
                        {link.index}
                      </span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="masthead__actions">
              <span className="masthead__status">
                <span className="pulse-dot" aria-hidden="true" /> OPEN TO WORK
              </span>
              <a
                className="masthead__resume"
                href={profile.resume}
                download={profile.resumeName}
                aria-label="Download résumé"
                title="Download résumé"
              >
                <ArrowDown size={14} />
                <span>Résumé</span>
              </a>
              <ThemeToggle />
              <button
                ref={toggleRef}
                type="button"
                className="menu-trigger"
                aria-expanded={open}
                aria-controls="navigation-drawer"
                onClick={() => setOpen(true)}
              >
                Menu <Menu size={16} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={`nav-scrim ${open ? 'is-open' : ''}`} aria-hidden="true" onClick={closeDrawer} />

      <aside
        ref={drawerRef}
        id="navigation-drawer"
        className={`nav-drawer ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="nav-drawer__top">
          <span className="nav-drawer__brand">
            <span className="nav-drawer__mark" aria-hidden="true">
              M.
            </span>
            <span className="nav-drawer__id">
              METHILA M
              <small>PORTFOLIO / 2026</small>
            </span>
          </span>
          <button ref={closeRef} type="button" className="nav-drawer__close" onClick={closeDrawer}>
            Close <Close size={17} />
          </button>
        </div>

        <div className="nav-drawer__inner">
          <p className="nav-drawer__label">INDEX / 07 ROUTES</p>
          <nav aria-label="Mobile navigation">
            <ul className="nav-drawer__links">
              {navLinks.map((link, index) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => navigateFromDrawer(link.id)}
                    style={{ '--drawer-delay': `${110 + index * 45}ms` }}
                  >
                    <span className="nav-drawer__number">{link.index}</span>
                    <span className="nav-drawer__text">{link.label}</span>
                    <ArrowUpRight size={19} className="nav-drawer__arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-drawer__footer">
            <a className="nav-drawer__email" href={`mailto:${profile.email}`} onClick={closeDrawer}>
              {profile.email}
            </a>
            <div className="nav-drawer__meta">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" onClick={closeDrawer} aria-label="LinkedIn">
                <Linkedin size={15} /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" onClick={closeDrawer} aria-label="GitHub">
                <Github size={15} /> GitHub
              </a>
              <a href={`mailto:${profile.email}`} onClick={closeDrawer} aria-label="Email Methila">
                <Mail size={15} /> Email
              </a>
            </div>
            <a className="nav-drawer__resume" href={profile.resume} download={profile.resumeName} onClick={closeDrawer}>
              Download résumé <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
