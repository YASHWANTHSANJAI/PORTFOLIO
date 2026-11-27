import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks.js';

/**
 * Full-screen background: drifting circuit nodes, pointer links and sparks,
 * plus the targeting-reticle cursor (desktop only).
 */
export default function Field() {
  const canvasRef = useRef(null);
  const curRef = useRef(null);
  const dotRef = useRef(null);
  const xyRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = prefersReducedMotion();
    const fine = window.matchMedia('(pointer: fine)').matches;
    const cv = canvasRef.current, cx = cv.getContext('2d');
    const cur = curRef.current, dot = dotRef.current, xy = xyRef.current;
    let W = 0, H = 0, nodes = [], sparks = [], raf = 0, rxp = -100, ryp = -100;
    const ptr = { x: -999, y: -999, on: false };

    const resize = () => {
      const r = Math.min(window.devicePixelRatio || 1, 1.6);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * r; cv.height = H * r; cv.style.width = `${W}px`; cv.style.height = `${H}px`;
      cx.setTransform(r, 0, 0, r, 0, 0);
      const n = Math.max(24, Math.min(64, Math.floor((W * H) / 24000)));
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.16, vy: (Math.random() - 0.5) * 0.16, p: Math.random() * 6.28,
      }));
    };

    const draw = t => {
      cx.clearRect(0, 0, W, H);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduced) {
          a.x += a.vx; a.y += a.vy;
          if (a.x < 0 || a.x > W) a.vx *= -1;
          if (a.y < 0 || a.y > H) a.vy *= -1;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            cx.strokeStyle = `rgba(95,212,255,${(1 - d / 130) * 0.1})`; cx.lineWidth = 0.6;
            cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke();
          }
        }
        const pd = Math.hypot(a.x - ptr.x, a.y - ptr.y);
        if (ptr.on && pd < 200) {
          cx.strokeStyle = `rgba(95,212,255,${(1 - pd / 200) * 0.32})`; cx.lineWidth = 0.8;
          cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(ptr.x, ptr.y); cx.stroke();
        }
        const pulse = 0.5 + 0.5 * Math.sin(t * 0.0009 + a.p);
        cx.fillStyle = `rgba(150,225,255,${0.2 + pulse * 0.4})`;
        cx.beginPath(); cx.arc(a.x, a.y, 1 + pulse * 0.8, 0, 6.28); cx.fill();
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx; s.y += s.vy; s.vx *= 0.95; s.vy *= 0.95; s.l -= 0.03;
        if (s.l <= 0) { sparks.splice(i, 1); continue; }
        cx.fillStyle = s.red ? `rgba(255,80,95,${s.l * 0.8})` : `rgba(181,240,255,${s.l * 0.9})`;
        cx.fillRect(s.x, s.y, s.z, s.z);
      }
    };

    const loop = now => {
      draw(now);
      if (fine) {
        rxp += (ptr.x - rxp) * 0.22; ryp += (ptr.y - ryp) * 0.22;
        cur.style.transform = `translate(${rxp}px,${ryp}px)`;
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = e => {
      if (e.pointerType === 'touch') return;
      if (!ptr.on) { rxp = e.clientX; ryp = e.clientY; }
      ptr.x = e.clientX; ptr.y = e.clientY; ptr.on = true;
      cur.classList.add('live'); dot.classList.add('live');
      dot.style.transform = `translate(${ptr.x}px,${ptr.y}px)`;
      root.style.setProperty('--px', `${ptr.x}px`); root.style.setProperty('--py', `${ptr.y}px`);
      xy.textContent = `X ${String(Math.round(ptr.x)).padStart(4, '0')} · Y ${String(Math.round(ptr.y)).padStart(4, '0')}`;
      if (!reduced && Math.random() < 0.5) {
        sparks.push({ x: ptr.x, y: ptr.y, vx: (Math.random() - 0.5) * 1.6, vy: (Math.random() - 0.5) * 1.6, l: 0.8, z: Math.random() * 1.8 + 0.6, red: Math.random() < 0.12 });
      }
      if (sparks.length > 90) sparks.shift();
      cur.classList.toggle('lock', !!e.target.closest('a, button, input, select, textarea, .chip-s, .tag, label'));
    };
    const onLeave = () => { ptr.on = false; cur.classList.remove('live'); dot.classList.remove('live'); };
    const onDown = () => {
      cur.classList.add('press');
      if (!reduced) for (let i = 0; i < 14; i++) {
        const a = (i / 14) * 6.28;
        sparks.push({ x: ptr.x, y: ptr.y, vx: Math.cos(a) * 3, vy: Math.sin(a) * 3, l: 1, z: 1.6, red: i % 4 === 0 });
      }
    };
    const onUp = () => cur.classList.remove('press');

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (fine) {
      root.classList.add('fine');
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);
      window.addEventListener('pointerdown', onDown);
      window.addEventListener('pointerup', onUp);
    }
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      root.classList.remove('fine');
    };
  }, []);

  return (
    <>
      <canvas id="field" ref={canvasRef} aria-hidden="true" />
      <div className="cur" ref={curRef} aria-hidden="true">
        <svg viewBox="0 0 46 46">
          <g className="spin" fill="none" stroke="#5fd4ff">
            <circle cx="23" cy="23" r="15" strokeWidth="1.2" strokeDasharray="6 5" opacity=".9" />
            <path d="M23 2v6M23 38v6M2 23h6M38 23h6" strokeWidth="1.4" />
          </g>
          <g className="brk" fill="none" stroke="#ff3b4e" strokeWidth="1.4">
            <path d="M6 13V6h7M33 6h7v7M40 33v7h-7M13 40H6v-7" />
          </g>
        </svg>
        <span className="cur-xy" ref={xyRef}>X 0000 · Y 0000</span>
      </div>
      <div className="cur-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
}
