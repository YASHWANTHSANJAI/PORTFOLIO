import { useEffect, useRef, useState } from 'react';
import { layers, modules, ringSkills } from '../data.js';
import { prefersReducedMotion } from '../hooks.js';
import SectionHead from './SectionHead.jsx';

/** Isometric stack of the five layers; hover a row or plate to lift it. */
function LayerStack() {
  const [on, setOn] = useState(0);
  const hover = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setInterval(() => { if (!hover.current) setOn(i => (i + 1) % layers.length); }, 2400);
    return () => clearInterval(t);
  }, []);

  const pick = i => () => { hover.current = true; setOn(i); };
  const release = () => { hover.current = false; };

  return (
    <div className="stack-wrap reveal">
      <div className="stack-scene" aria-hidden="true">
        <div className="stack" onPointerLeave={release}>
          {layers.map(([l], i) => (
            <div key={l} className={`plate p${i + 1}${on === i ? ' on' : ''}`} data-l={l} style={{ '--i': i }} onPointerEnter={pick(i)} />
          ))}
        </div>
      </div>
      <div>
        <ol className="layers" onPointerLeave={release}>
          {layers.map(([l, name, desc], i) => (
            <li key={l} className={on === i ? 'on' : ''} onPointerEnter={pick(i)}>
              <small>{l}</small><strong>{name}</strong><span>{desc}</span>
            </li>
          ))}
        </ol>
        <p className="stack-cap">Physics → Circuits → Logic → Silicon → Systems</p>
      </div>
    </div>
  );
}

/** Tabbed domains of study. */
function Domains() {
  const [tab, setTab] = useState(1);
  const refs = useRef([]);
  const m = modules[tab];
  const onKey = e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const n = (tab + d + modules.length) % modules.length;
    setTab(n); refs.current[n]?.focus();
  };
  return (
    <div className="domains reveal">
      <div className="tabs" role="tablist" aria-label="Areas of study" onKeyDown={onKey}>
        {modules.map((x, i) => (
          <button key={x.code} ref={el => (refs.current[i] = el)} className="tab" role="tab" id={`tab-${i}`}
            aria-selected={tab === i} aria-controls="domain-panel" tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)}>
            <small>{x.code.split(' // ')[0]}</small>{x.title}
          </button>
        ))}
      </div>
      <div className="tabpanel" id="domain-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab}>
        <div>
          <span className="tp-state">{m.code.split(' // ')[1]} · {m.state}</span>
          <h3>{m.title}</h3>
          <p>{m.text}</p>
        </div>
        <ul className="checks">{m.tags.map(t => <li key={t}>{t}</li>)}</ul>
      </div>
    </div>
  );
}

export default function Arsenal() {
  const half = Math.ceil(ringSkills.length / 2);
  const rowA = ringSkills.slice(0, half), rowB = ringSkills.slice(half);
  return (
    <section id="skills">
      <div className="wrap">
        <SectionHead num="02" label="Skills" title={['From electron', <><em>to system</em></>]}
          note="Every device is built in layers. These are the layers I’m learning to work across, from the physics up." />
        <LayerStack />
        <Domains />
        <div className="skills-strip reveal" aria-label="Core skills">
          <div className="strip-row">{[...rowA, ...rowA, ...rowA, ...rowA].map((s, i) => <span key={i} aria-hidden={i >= rowA.length}>{s}</span>)}</div>
          <div className="strip-row rev">{[...rowB, ...rowB, ...rowB, ...rowB].map((s, i) => <span key={i} aria-hidden={i >= rowB.length}>{s}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
