import About from './components/About';
import BackToTop from './components/BackToTop';
import Contact from './components/Contact';
import Credentials from './components/Credentials';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import PageTexture from './components/PageTexture';
import Projects from './components/Projects';
import Skills from './components/Skills';
import StatsBand from './components/StatsBand';

export default function App() {
  return (
    <div id="top" className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <PageTexture />
      <Header />

      <main id="main" tabIndex={-1}>
        <Hero />
        <StatsBand />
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
