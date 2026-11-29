import { profile } from './data.js';
import { useResumeAvailable, useReveal, useScrollState } from './hooks.js';
import Boot from './components/Boot.jsx';
import Field from './components/Field.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Arsenal from './components/Arsenal.jsx';
import Projects from './components/Projects.jsx';
import Training from './components/Training.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  const { active, progress } = useScrollState();
  const resume = useResumeAvailable();
  useReveal();

  return (
    <>
      <Boot />
      <Field />
      <Navbar active={active} progress={progress} />
      <main>
        <div className="wrap">
          <Hero resume={resume} />
          <About />
          <Arsenal />
          <Projects />
          <Training />
          <Contact resume={resume} />
        </div>
      </main>
      <footer>
        <div className="wrap foot">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Nano build · Engineered from scratch</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
