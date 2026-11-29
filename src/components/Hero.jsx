import { useEffect, useRef, useState } from 'react';
import { profile } from '../data.js';
import { prefersReducedMotion } from '../hooks.js';

const FORMS = ['Sphere', 'YS', 'Chip', 'Signal'];

/** Sample points from a 2D drawing on an offscreen canvas. */
function sample(draw, S, n) {
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.strokeStyle = '#fff';
  draw(g, S);
  const d = g.getImageData(0, 0, S, S).data, pts = [];
  const stepPx = Math.max(2, Math.round(S / 150));
  for (let y = 0; y < S; y += stepPx) for (let x = 0; x < S; x += stepPx) if (d[(y * S + x) * 4 + 3] > 128) pts.push([x, y]);
  const out = [];
  for (let i = 0; i < n; i++) {
    const p = pts.length ? pts[Math.floor(Math.random() * pts.length)] : [S / 2, S / 2];
    out.push([p[0] + (Math.random() - 0.5) * stepPx, p[1] + (Math.random() - 0.5) * stepPx]);
  }
  return out;
}

const drawYS = (g, S) => {
  g.font = `800 ${S * 0.46}px Saira, "Segoe UI", sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('YS', S / 2, S * 0.53);
};
const drawChip = (g, S) => {
  const m = S * 0.27, w = S - m * 2;
  g.lineWidth = S * 0.035; g.lineJoin = 'round';
  g.beginPath(); g.roundRect(m, m, w, w, S * 0.05); g.stroke();
  g.lineWidth = S * 0.02;
  g.strokeRect(m + w * 0.28, m + w * 0.28, w * 0.44, w * 0.44);
  g.lineWidth = S * 0.026; g.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const o = m + w * (0.14 + i * 0.18);
    g.beginPath();
    g.moveTo(o, m - S * 0.03); g.lineTo(o, m - S * 0.11);
    g.moveTo(o, m + w + S * 0.03); g.lineTo(o, m + w + S * 0.11);
    g.moveTo(m - S * 0.03, o); g.lineTo(m - S * 0.11, o);
    g.moveTo(m + w + S * 0.03, o); g.lineTo(m + w + S * 0.11, o);
    g.stroke();
  }
};
const drawSignal = (g, S) => {
  g.lineWidth = S * 0.03; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath();
  for (let x = S * 0.08; x <= S * 0.92; x += 2) {
    const u = (x - S * 0.08) / (S * 0.84);
    const y = S / 2 + Math.sin(u * Math.PI * 4) * S * 0.18 * Math.sin(u * Math.PI);
    x === S * 0.08 ? g.moveTo(x, y) : g.lineTo(x, y);
  }
  g.stroke();
  g.lineWidth = S * 0.012;
  g.beginPath(); g.moveTo(S * 0.08, S / 2); g.lineTo(S * 0.92, S / 2); g.stroke();
};

/**
 * Nano-core: a swarm of red & gold particles that flows between forms —
 * a rotating sphere, the YS monogram, a chip and a signal wave.
 * The pointer pushes particles aside; they flow back like liquid.
 */
function NanoCore() {
  const ref = useRef(null);
  const [form, setForm] = useState(0);

  useEffect(() => {
    const cv = ref.current, cx = cv.getContext('2d');
    const reduced = prefersReducedMotion();
    const small = window.innerWidth < 680;
    const N = small ? 800 : 1400;
    let S = 0, raf = 0, shapes = [], idx = 0, lastSwitch = performance.now(), rot = 0, alive = true;
    const ptr = { x: -9999, y: -9999 };
    const P = Array.from({ length: N }, (_, i) => ({
      x: Math.random(), y: Math.random(), vx: 0, vy: 0,
      tone: i % 9 === 0 ? 2 : i % 3 === 0 ? 1 : 0, ph: Math.random() * 6.28, sz: 1.3 + Math.random() * 1.6,
    }));
    // fibonacci sphere (unit)
    const sphere = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.39996;
      return [Math.cos(th) * r, y, Math.sin(th) * r];
    });

    const build = () => {
      const r = Math.min(window.devicePixelRatio || 1, 2);
      S = cv.clientWidth;
      cv.width = S * r; cv.height = S * r; cx.setTransform(r, 0, 0, r, 0, 0);
      const k = 1 / 300;
      shapes = [null, drawYS, drawChip, drawSignal].map(f => (f ? sample(f, 300, N).map(([x, y]) => [x * k, y * k]) : null));
    };

    const target = (i, t) => {
      if (idx === 0) {
        const [x, y, z] = sphere[i];
        const ca = Math.cos(rot), sa = Math.sin(rot), cb = Math.cos(0.35), sb = Math.sin(0.35);
        const x1 = x * ca + z * sa, z1 = -x * sa + z * ca;
        const y1 = y * cb - z1 * sb, z2 = y * sb + z1 * cb;
        const wob = 1 + Math.sin(t * 0.002 + i * 0.05) * 0.03;
        return [0.5 + x1 * 0.36 * wob, 0.5 + y1 * 0.36 * wob, z2];
      }
      const p = shapes[idx][i];
      return [p[0], p[1], 0.4];
    };

    const frame = t => {
      if (!alive) return;
      if (t - lastSwitch > (idx === 0 ? 4200 : 3400)) {
        idx = (idx + 1) % 4; lastSwitch = t; setForm(idx);
        // burst when changing form -> liquid re-assembly
        for (const p of P) { p.vx += (Math.random() - 0.5) * 0.012; p.vy += (Math.random() - 0.5) * 0.012; }
      }
      rot += 0.006;
      cx.clearRect(0, 0, S, S);
      cx.globalCompositeOperation = 'lighter';
      const px = ptr.x / S, py = ptr.y / S;
      for (let i = 0; i < N; i++) {
        const p = P[i];
        const [tx, ty, tz] = target(i, t);
        p.vx += (tx - p.x) * 0.018; p.vy += (ty - p.y) * 0.018;
        const dx = p.x - px, dy = p.y - py, d2 = dx * dx + dy * dy;
        if (d2 < 0.012) { const d = Math.sqrt(d2) || 0.001, f = (0.11 - d) * 0.02; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
        p.vx += Math.sin(t * 0.0013 + p.ph) * 0.00006; p.vy += Math.cos(t * 0.0011 + p.ph) * 0.00006;
        p.vx *= 0.88; p.vy *= 0.88;
        p.x += p.vx; p.y += p.vy;
        const depth = 0.55 + (tz + 1) * 0.3;
        const a = Math.min(1, depth);
        cx.fillStyle = p.tone === 2 ? `rgba(242,234,218,${a * 0.9})` : p.tone === 1 ? `rgba(206,38,62,${a * 0.9})` : `rgba(212,176,106,${a * 0.85})`;
        const z = p.sz * (0.7 + depth * 0.6);
        cx.fillRect(p.x * S - z / 2, p.y * S - z / 2, z, z);
      }
      cx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(frame);
    };

    const onMove = e => { const b = cv.getBoundingClientRect(); ptr.x = e.clientX - b.left; ptr.y = e.clientY - b.top; };
    const onOut = () => { ptr.x = ptr.y = -9999; };
    const onResize = () => build();

    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (!alive) return;
      build();
      if (reduced) { idx = 1; setForm(1); P.forEach((p, i) => { [p.x, p.y] = shapes[1][i]; }); frame(performance.now()); cancelAnimationFrame(raf); }
      else raf = requestAnimationFrame(frame);
    });
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerleave', onOut);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      alive = false; cancelAnimationFrame(raf);
      cv.removeEventListener('pointermove', onMove);
      cv.removeEventListener('pointerleave', onOut);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="nano" role="img" aria-label="Animated particle swarm forming a sphere, the YS monogram, a chip and a signal wave">
      <div className="orbit" aria-hidden="true" />
      <canvas ref={ref} aria-hidden="true" />
      <div className="ro tl"><b>{profile.name}</b>Engineer · ECE</div>
      <div className="ro tr"><b>● Nano-core live</b>Fluid state</div>
      <div className="ro bl"><b>ECE / 2029</b>Class of</div>
      <div className="ro br"><b>Form · <span className="form-name">{FORMS[form]}</span></b>Hover to disturb</div>
    </div>
  );
}

export default function Hero({ resume }) {
  return (
    <section className="hero wrap" id="home">
      <div>
        <div className="eyebrow"><i />Electronics &amp; Communication Engineering</div>
        <h1>I don’t stop at <em>how.</em><span>I chase the why.</span></h1>
        <p className="hero-copy">{profile.intro}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">Explore my work <span aria-hidden="true">↘</span></a>
          {resume && <a className="btn" href="/resume.pdf" download>Download résumé</a>}
          <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-meta">
          <div><small>Currently</small><strong>B.Tech ECE student</strong></div>
          <div><small>Graduating</small><strong>Class of 2029</strong></div>
          <div><small>Focus</small><strong>Embedded · VLSI · Hardware</strong></div>
        </div>
      </div>
      <NanoCore />
    </section>
  );
}
