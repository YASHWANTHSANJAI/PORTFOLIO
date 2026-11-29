import { training } from '../data.js';
import Panel from './Panel.jsx';
import SectionHead from './SectionHead.jsx';

export default function Training() {
  return (
    <section id="learning">
      <svg className="lattice" viewBox="0 0 360 360" aria-hidden="true">
        <defs>
          <pattern id="hexp" width="24" height="41.6" patternUnits="userSpaceOnUse">
            <path d="M12 27.7L0 20.8V6.9L12 0l12 6.9v13.9L12 27.7zm0 0v13.9" fill="none" stroke="#f2c14e" strokeOpacity=".35" />
          </pattern>
          <radialGradient id="hexm"><stop offset=".2" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <mask id="hexmask"><circle cx="180" cy="180" r="180" fill="url(#hexm)" /></mask>
        </defs>
        <rect width="360" height="360" fill="url(#hexp)" mask="url(#hexmask)" />
        <circle cx="180" cy="180" r="120" fill="none" stroke="#d61f30" strokeOpacity=".35" strokeDasharray="4 10" />
      </svg>
      <SectionHead index="04 // Training arc" title="Current" outline="learning"
        note="Every hero has a training arc. These are the ten things I’m actively learning right now, alongside my degree." />
      <div className="train-grid">
        {training.map((t, i) => (
          <Panel as="article" key={t.title} className="train">
            <div className="train-top">
              <span className="train-num">{String(i + 1).padStart(2, '0')}</span>
              <span className={`train-cat${t.amber ? ' amber' : ''}`}>{t.cat}</span>
            </div>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
            <div className="train-bar">{t.status || 'IN TRAINING'}<i /></div>
          </Panel>
        ))}
      </div>
    </section>
  );
}
