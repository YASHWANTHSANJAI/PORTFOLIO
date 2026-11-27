import { projects } from '../data.js';
import Panel from './Panel.jsx';
import SectionHead from './SectionHead.jsx';

const WAVE_DELAYS = [-0.1, -0.5, -0.2, -0.8, -0.3, -0.9, -0.4, -0.7, -0.15, -0.6, -0.35];

function Viz({ type }) {
  if (type === 'radar') return <div className="viz radar" aria-hidden="true"><i /><i /></div>;
  if (type === 'wave') {
    return (
      <div className="viz wave" aria-hidden="true">
        {WAVE_DELAYS.map((d, i) => <i key={i} style={{ animationDelay: `${d}s` }} />)}
      </div>
    );
  }
  if (type === 'ir') {
    return (
      <div className="viz ir" aria-hidden="true">
        <svg viewBox="0 0 92 92">
          <rect x="14" y="36" width="14" height="20" fill="none" stroke="#5fd4ff" strokeWidth="1.6" />
          <circle cx="21" cy="46" r="3" fill="#ff3b4e" />
          <path className="w" d="M36 34q8 12 0 24" />
          <path className="w w2" d="M46 28q12 18 0 36" />
          <path className="w w3" d="M56 22q16 24 0 48" />
          <path className="drop" d="M74 30c4 6 6 9 6 12a6 6 0 01-12 0c0-3 2-6 6-12z" />
        </svg>
      </div>
    );
  }
  return (
    <div className="viz shield" aria-hidden="true">
      <svg viewBox="0 0 92 92">
        <path d="M46 14l24 9v18c0 16-10 28-24 35-14-7-24-19-24-35V23z" fill="rgba(95,212,255,.08)" stroke="#5fd4ff" strokeWidth="1.6" />
        <path className="chk" d="M35 46l8 8 15-16" fill="none" stroke="#7dffb2" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect className="scan" x="22" y="18" width="48" height="2" fill="#b5f0ff" opacity=".7" />
      </svg>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <SectionHead index="03 // Suit diagnostics" title="Things" outline="I’ve built"
        note="Each project is a module in the suit — from embedded hardware that keeps people safe to software that protects them." />
      <div className="diag-grid">
        {projects.map(p => (
          <Panel as="article" key={p.name} className="diag">
            <div className="diag-head">
              <Viz type={p.viz} />
              <div className="diag-id">
                <span className="code">{p.code}</span>
                <h3>{p.name}</h3>
                <p className="sub">{p.sub}</p>
                <span className="stat">{p.status}</span>
              </div>
            </div>
            <ul className="points">
              {p.points.map(([k, v]) => <li key={k}><b>{k}</b>{v}</li>)}
            </ul>
            <div className="diag-foot">
              <div className="tags">{p.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
              {p.link
                ? <a className="d-link" href={p.link} target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>
                : <span className="d-link muted">Embedded system</span>}
            </div>
          </Panel>
        ))}
      </div>
    </section>
  );
}
