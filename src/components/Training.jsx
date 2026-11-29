import { useState } from 'react';
import { training } from '../data.js';
import SectionHead from './SectionHead.jsx';

const group = t => (t.amber ? 'Courses' : t.cat);

export default function Training() {
  const [f, setF] = useState('All');
  const cats = ['All', ...new Set(training.map(group))];
  const list = training.map((t, i) => ({ ...t, n: i + 1 })).filter(t => f === 'All' || group(t) === f);

  return (
    <section id="learning">
      <div className="wrap">
        <SectionHead num="04" label="Learning" title={['Current', <><em>learning</em></>]}
          note="Ten things I’m actively learning right now, alongside my degree." />
        <div className="filters reveal" role="group" aria-label="Filter by area">
          {cats.map(c => (
            <button key={c} type="button" className={`filter${f === c ? ' on' : ''}`} aria-pressed={f === c} onClick={() => setF(c)}>
              {c}<span>{c === 'All' ? training.length : training.filter(t => group(t) === c).length}</span>
            </button>
          ))}
        </div>
        <div className="reveal">
        <ul className="course-list" key={f}>
          {list.map((t, i) => (
            <li className="course" key={t.title} style={{ '--k': `${i * 60}ms` }}>
              <span className="cn">{String(t.n).padStart(2, '0')}</span>
              <div><h3>{t.title}</h3><span className="cc">{t.cat}</span></div>
              <p>{t.text}</p>
              <span className={`cs${t.status ? ' live' : ''}`}><i />{t.status || 'STUDYING'}</span>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
