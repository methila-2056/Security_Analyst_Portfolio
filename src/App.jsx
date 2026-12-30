import { useEffect } from 'react';
import About from './components/About';
import BackToTop from './components/BackToTop';
import Contact from './components/Contact';
import Credentials from './components/Credentials';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import PageTexture from './components/PageTexture';
import Projects from './components/Projects';
import Skills from './components/Skills';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const inAnimations = new Map();
    const outAnimations = new Map();

    const fadeIn = (el) =>
      el.animate(
        [
          { opacity: 0, transform: 'translateY(80px) scale(0.96)' },
          { opacity: 1, transform: 'translateY(0px) scale(1)' },
        ],
        { duration: 1000, easing: EASE, fill: 'forwards' }
      );

    const fadeOut = (el) =>
      el.animate(
        [
          { opacity: 1, transform: 'translateY(0px) scale(1)' },
          { opacity: 0, transform: 'translateY(-70px) scale(0.94)' },
        ],
        { duration: 1000, easing: EASE, fill: 'forwards' }
      );

    const handleEntries = (entries) => {
      for (const entry of entries) {
        const el = entry.target;
        if (entry.isIntersecting) {
          outAnimations.get(el)?.cancel();
          inAnimations.get(el)?.cancel();
          inAnimations.set(el, fadeIn(el));
        } else {
          inAnimations.get(el)?.cancel();
          outAnimations.get(el)?.cancel();
          const next = fadeOut(el);
          outAnimations.set(el, next);
          next.play();
        }
      }
    };

    const observer = new IntersectionObserver(handleEntries, {
      threshold: 0.2,
      rootMargin: '0px 0px -6% 0px',
    });

    const sections = Array.from(document.querySelectorAll('main > section, footer.site-footer'));
    sections.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      inAnimations.forEach((anim) => anim.cancel());
      outAnimations.forEach((anim) => anim.cancel());
    };
  }, []);

  return (
    <div id="top" className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <PageTexture />
      <Header />

      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Credentials />
        <Education />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
