import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../hooks.js';

const seen = () => { try { return sessionStorage.getItem('ys-boot'); } catch { return null; } };
const markSeen = () => { try { sessionStorage.setItem('ys-boot', '1'); } catch { /* storage blocked */ } };

/**
 * Nano deployment intro (once per visit): a wall of hex cells charges up,
 * then dissolves outward from the centre to reveal the site.
 * Click or press any key to skip.
 */
export default function Boot() {
  const [show] = useState(() => !prefersReducedMotion() && !seen());
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState(show ? 'load' : 'gone'); // load → go → done → gone
  const cvRef = useRef(null);
  const goAt = useRef(0);

  useEffect(() => {
    if (!show) return;
    const cv = cvRef.current, cx = cv.getContext('2d');
    const r = Math.min(window.devicePixelRatio || 1, 1.6);
    const W = window.innerWidth, H = window.innerHeight;
    cv.width = W * r; cv.height = H * r; cx.setTransform(r, 0, 0, r, 0, 0);
    const R = W < 680 ? 18 : 24, hw = Math.sqrt(3) * R, cells = [];
    for (let row = -1, y = 0; y < H + R * 2; row++, y = row * R * 1.5) {
      for (let x = (row % 2 ? hw / 2 : 0) - hw; x < W + hw; x += hw) {
        const d = Math.hypot(x - W / 2, y - H / 2);
        cells.push({ x, y, d, n: Math.random() });
      }
    }
    const maxD = Math.hypot(W / 2, H / 2);
    const start = performance.now();
    let raf = 0, finished = false;

    const hex = (x, y, s) => {
      cx.beginPath();
      for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i + Math.PI / 6; cx.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); }
      cx.closePath();
    };

    const draw = t => {
      const el = t - start;
      cx.clearRect(0, 0, W, H);
      const go = goAt.current ? (t - goAt.current) / 900 : 0;         // 0 → 1 dissolve
      const charge = Math.min(1, el / 1500);
      if (go === 0) { cx.fillStyle = '#0b0b0c'; cx.fillRect(0, 0, W, H); }
      for (const c of cells) {
        let s = go > 0 ? R * 1.04 : R * 0.94;
        let edge = 0;
        if (go > 0) {
          const front = go * 1.25 - (c.d / maxD) * 0.9 - c.n * 0.12;   // radial wave outward
          const k = Math.max(0, Math.min(1, front * 3));
          s *= 1 - k; edge = k > 0 && k < 1 ? 1 - Math.abs(k - 0.5) * 2 : 0;
          if (s <= 0.3) continue;
        }
        const lit = Math.max(0, Math.min(1, charge * 1.6 - (c.d / maxD) - c.n * 0.3));
        hex(c.x, c.y, s);
        cx.fillStyle = edge ? `rgba(212,176,106,${0.15 + edge * 0.45})` : `rgb(${13 + lit * 12},${12 + lit * 6},${13 + lit * 6})`;
        cx.fill();
        cx.strokeStyle = edge ? 'rgba(236,214,164,.8)' : `rgba(212,176,106,${0.04 + lit * 0.14})`;
        cx.lineWidth = 1; cx.stroke();
      }
      if (go >= 1.3) { finished = true; setPhase('done'); return; }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const tick = setInterval(() => setPct(p => Math.min(100, p + 4 + Math.floor(Math.random() * 7))), 70);
    const go = () => { if (!goAt.current) { goAt.current = performance.now(); setPct(100); setPhase('go'); markSeen(); } };
    const auto = setTimeout(go, 1700);
    window.addEventListener('keydown', go, { once: true });
    cv.parentElement.addEventListener('click', go);

    return () => { if (!finished) cancelAnimationFrame(raf); clearInterval(tick); clearTimeout(auto); window.removeEventListener('keydown', go); };
  }, [show]);

  useEffect(() => {
    if (phase !== 'done') return;
    const t = setTimeout(() => setPhase('gone'), 400);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === 'gone') return null;
  return (
    <div id="boot" className={phase === 'load' ? '' : phase} aria-hidden="true">
      <canvas ref={cvRef} />
      <div className="boot-box">
        <p>DEPLOYING NANO-INTERFACE</p>
        <div className="boot-pct">{String(Math.min(pct, 100)).padStart(3, '0')}%</div>
        <p style={{ color: 'var(--muted)', letterSpacing: '.24em' }}>YASHWANTH SANJAI S · ECE</p>
        <div className="boot-skip">CLICK ANYWHERE TO SKIP</div>
      </div>
    </div>
  );
}
