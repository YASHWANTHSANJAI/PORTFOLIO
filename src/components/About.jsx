import { about, facts } from '../data.js';
import Panel from './Panel.jsx';
import SectionHead from './SectionHead.jsx';

const ICONS = {
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6" /></>,
  cap: <><path d="M3 9l9-5 9 5-9 5-9-5z" /><path d="M7 11.5V16c3 2 7 2 10 0v-4.5" /></>,
  cal: <><rect x="4" y="5" width="16" height="15" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
  chip: <><rect x="7" y="7" width="10" height="10" /><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" /></>,
  signal: <><path d="M4 12a8 8 0 0116 0M7 12a5 5 0 0110 0" /><circle cx="12" cy="12" r="1.5" /><path d="M12 14v6" /></>,
  check: <path d="M5 12l4 4 10-10" />,
};

export default function About() {
  return (
    <section id="about">
      <SectionHead index="01 // Origin" title="About" outline="me"
        note="Every system has an origin story. This is mine — the person behind the circuits." />
      <div className="about-grid">
        <Panel as="article">
          <div className="file-bar"><span>Personnel file · <b>YS-01</b></span><span>Clearance: <b>Public</b></span></div>
          <div className="about-copy">{about.map((p, i) => <p key={i}>{p}</p>)}</div>
        </Panel>
        <Panel as="aside" aria-label="Profile details">
          <div className="file-bar"><span>System readout</span><span><b>● Synced</b></span></div>
          <div className="readouts">
            {facts.map(f => (
              <div className="ro-row" key={f.label}>
                <span className="ic"><svg viewBox="0 0 24 24">{ICONS[f.icon]}</svg></span>
                <small>{f.label}</small>
                {f.languages ? (
                  <div className="langs">
                    {f.languages.map(l => <span className="lang" key={l}><i><b /><b /><b /></i>{l}</span>)}
                  </div>
                ) : <strong>{f.value}</strong>}
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </section>
  );
}
