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

const TICKER = ['Embedded systems', 'VLSI design', 'Digital logic', 'Verilog HDL', 'Microcontrollers', 'Circuit analysis', 'Hardware', 'Signals & systems'];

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
        <Hero resume={resume} />
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">{[...TICKER, ...TICKER].map((t, i) => <span key={i}>{t}</span>)}</div>
        </div>
        <About />
        <Arsenal />
        <Projects />
        <Training />
        <Contact resume={resume} />
      </main>
      <footer>
        <div className="wrap">
          <p className="wordmark" aria-hidden="true">Yashwanth Sanjai</p>
          <div className="foot">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span>Designed &amp; engineered from scratch</span>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
