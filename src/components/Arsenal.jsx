import { useEffect, useRef } from 'react';
import { layers, modules, ringSkills } from '../data.js';
import { prefersReducedMotion } from '../hooks.js';
import Panel from './Panel.jsx';
import SectionHead from './SectionHead.jsx';

/** Rotating holographic ring of skills (projected ellipse with depth). */
function SkillRing() {
  const wrapRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const ring = ringRef.current, wrap = wrapRef.current;
    const chips = [...ring.querySelectorAll('.chip-s')];
    const orbits = ring.querySelectorAll('.orbit');
    const reduced = prefersReducedMotion();
    let rx = 0, ry = 0, speed = 1, angle = 0, last = performance.now(), raf = 0;

    const size = () => {
      const w = ring.clientWidth, h = ring.clientHeight;
      rx = Math.min(w * 0.36, 280); ry = Math.min(h * 0.32, rx * 0.5);
      orbits[0].style.width = `${rx * 2}px`; orbits[0].style.height = `${ry * 2}px`;
      orbits[1].style.width = `${rx * 2.3}px`; orbits[1].style.height = `${ry * 2.3}px`;
    };
    const place = () => chips.forEach((c, i) => {
      const a = angle + (i * Math.PI * 2) / chips.length;
      const x = Math.cos(a) * rx, y = Math.sin(a) * ry, d = (Math.sin(a) + 1) / 2;
      c.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${(0.66 + d * 0.42).toFixed(3)})`;
      c.style.opacity = (0.2 + d * 0.8).toFixed(2);
      c.style.zIndex = d > 0.5 ? 8 : 3;
    });
    const loop = now => {
      angle += Math.min(now - last, 50) * 0.00028 * speed; last = now;
      place(); raf = requestAnimationFrame(loop);
    };
    const slow = () => { speed = 0.25; }, fast = () => { speed = 1; };
    const onResize = () => { size(); place(); };

    size(); place();
    if (!reduced) raf = requestAnimationFrame(loop);
    wrap.addEventListener('pointerenter', slow);
    wrap.addEventListener('pointerleave', fast);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointerenter', slow);
      wrap.removeEventListener('pointerleave', fast);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <Panel spot={false} className="ring-wrap" aria-label="Skill matrix">
      <div ref={wrapRef} style={{ position: 'absolute', inset: 0 }}>
        <div className="ring-label">SKILL MATRIX · <b>ROTATING</b></div>
        <div className="ring" ref={ringRef}>
          <div className="orbit o1" /><div className="orbit o2" />
          <div className="core"><div><b>CORE<br />SYSTEMS</b><small>{ringSkills.length} ONLINE</small></div></div>
          {ringSkills.map(s => <span className="chip-s" key={s}>{s}</span>)}
        </div>
      </div>
    </Panel>
  );
}

export default function Arsenal() {
  return (
    <section id="skills">
      <SectionHead index="02 // Arsenal" title="From electron" outline="to system"
        note="Every device is built in layers. These are the layers I’m learning to work across, from the physics up." />
      <div className="arsenal-top">
        <SkillRing />
        <Panel spot={false} className="route">
          <p className="route-title">Power routing · <b>L1 → L5</b></p>
          <ol className="layers">
            {layers.map(([l, name, desc]) => <li key={l}><small>{l}</small><strong>{name}</strong><span>{desc}</span></li>)}
          </ol>
        </Panel>
      </div>
      <div className="mod-grid">
        {modules.map(m => (
          <Panel as="article" key={m.code} className={`mod${m.vib ? ' vib' : ''}`}>
            <div className="mod-code">{m.code}<span>{m.state}</span></div>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
            <div className="tags">{m.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
          </Panel>
        ))}
      </div>
    </section>
  );
}
