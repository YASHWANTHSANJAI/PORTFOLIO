import { about, facts, profile } from '../data.js';
import SectionHead from './SectionHead.jsx';
import { Mark } from './Navbar.jsx';

const HEADINGS = ['Curiosity first', 'Close to the hardware', 'Learn by building', 'What I value'];

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <SectionHead num="01" label="About" title={['The engineer', <>behind <em>the circuits</em></>]}
          note="Every system has an origin story. This is mine — the person behind the circuits." />
        <div className="about">
          <aside className="idcard reveal" aria-label="Profile details">
            <div className="id-top">
              <div className="mark"><Mark /></div>
              <strong>{profile.name}</strong>
              <span>Electronics &amp; Communication Engineering</span>
              <span className="badge"><i />AVAILABLE</span>
            </div>
            <dl className="spec">
              {facts.map(f => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.languages
                    ? <span className="langs">{f.languages.map(l => <span className="lang" key={l}>{l}</span>)}</span>
                    : f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
          <div className="principles">
            {about.map((p, i) => (
              <article className={`principle reveal${i === 0 ? ' lead' : ''}`} key={i}>
                <span className="pn">0{i + 1}</span>
                <div><h3>{HEADINGS[i]}</h3><p>{p}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
