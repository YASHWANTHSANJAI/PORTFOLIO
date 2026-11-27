import { training } from '../data.js';
import Panel from './Panel.jsx';
import SectionHead from './SectionHead.jsx';

export default function Training() {
  return (
    <section id="learning">
      <svg className="mystic" viewBox="0 0 360 360" aria-hidden="true">
        <g className="m1" fill="none" stroke="#ffb547" strokeWidth="1">
          <circle cx="180" cy="180" r="170" strokeDasharray="2 6" /><circle cx="180" cy="180" r="150" />
          <path d="M180 30 L310 255 L50 255 Z" /><path d="M180 330 L50 105 L310 105 Z" />
        </g>
        <g className="m2" fill="none" stroke="#ffb547" strokeWidth="1">
          <circle cx="180" cy="180" r="110" strokeDasharray="10 6" />
          <rect x="102" y="102" width="156" height="156" />
          <rect x="102" y="102" width="156" height="156" transform="rotate(45 180 180)" />
          <circle cx="180" cy="180" r="60" />
        </g>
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
