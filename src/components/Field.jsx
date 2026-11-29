import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks.js';

/**
 * Full-screen nano field: red & gold particles streaming along a slow
 * flow field. They swirl toward the pointer and scatter on click.
 * Also drives the liquid-droplet cursor and magnetic buttons (desktop).
 */
export default function Field() {
  const canvasRef = useRef(null);
  const curRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = prefersReducedMotion();
    const fine = window.matchMedia('(pointer: fine)').matches;
    const cv = canvasRef.current, cx = cv.getContext('2d');
    const cur = curRef.current, dot = dotRef.current;
    let W = 0, H = 0, parts = [], waves = [], raf = 0;
    const ptr = { x: -999, y: -999, on: false };
    const blob = { x: -100, y: -100, vx: 0, vy: 0 };
    let magnet = null;

    const spawn = p => {
      p.x = Math.random() * W; p.y = Math.random() * H;
      p.vx = 0; p.vy = 0; p.life = 200 + Math.random() * 400;
      p.red = Math.random() < 0.18; p.s = 0.6 + Math.random() * 1.2;
      return p;
    };

    const resize = () => {
      const r = Math.min(window.devicePixelRatio || 1, 1.6);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * r; cv.height = H * r; cv.style.width = `${W}px`; cv.style.height = `${H}px`;
      cx.setTransform(r, 0, 0, r, 0, 0);
      const n = Math.max(50, Math.min(160, Math.floor((W * H) / 11000)));
      parts = Array.from({ length: n }, () => spawn({}));
    };

    const angleAt = (x, y, t) =>
      (Math.sin(x * 0.0021 + t * 0.00011) + Math.cos(y * 0.0024 - t * 0.00009) + Math.sin((x + y) * 0.0011 + t * 0.00007)) * 1.15;

    const step = t => {
      // fade previous frame -> liquid trails, keeps canvas transparent
      cx.globalCompositeOperation = 'destination-out';
      cx.fillStyle = 'rgba(0,0,0,0.14)';
      cx.fillRect(0, 0, W, H);
      cx.globalCompositeOperation = 'lighter';

      for (const p of parts) {
        const a = angleAt(p.x, p.y, t);
        p.vx += Math.cos(a) * 0.045 * p.s; p.vy += Math.sin(a) * 0.045 * p.s;
        if (ptr.on) {
          const dx = ptr.x - p.x, dy = ptr.y - p.y, d2 = dx * dx + dy * dy;
          if (d2 < 180 * 180 && d2 > 1) {
            const d = Math.sqrt(d2), f = (1 - d / 180);
            p.vx += (dx / d) * f * 0.09 + (-dy / d) * f * 0.16;   // pull + swirl
            p.vy += (dy / d) * f * 0.09 + (dx / d) * f * 0.16;
          }
        }
        for (const w of waves) {
          const dx = p.x - w.x, dy = p.y - w.y, d = Math.hypot(dx, dy) || 1;
          if (Math.abs(d - w.r) < 26) { p.vx += (dx / d) * 1.4 * w.l; p.vy += (dy / d) * 1.4 * w.l; }
        }
        p.vx *= 0.94; p.vy *= 0.94;
        const ox = p.x, oy = p.y;
        p.x += p.vx; p.y += p.vy; p.life--;
        if (p.life < 0 || p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) { spawn(p); continue; }
        const sp = Math.min(Math.hypot(p.vx, p.vy), 4);
        cx.strokeStyle = p.red ? `rgba(200,36,60,${0.12 + sp * 0.08})` : `rgba(212,176,106,${0.08 + sp * 0.07})`;
        cx.lineWidth = p.s;
        cx.beginPath(); cx.moveTo(ox, oy); cx.lineTo(p.x, p.y); cx.stroke();
      }
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.r += 7; w.l -= 0.02;
        if (w.l <= 0) { waves.splice(i, 1); continue; }
        cx.strokeStyle = `rgba(212,176,106,${w.l * 0.25})`; cx.lineWidth = 1.2;
        cx.beginPath(); cx.arc(w.x, w.y, w.r, 0, 6.283); cx.stroke();
      }
      cx.globalCompositeOperation = 'source-over';
    };

    const loop = t => {
      if (!reduced) step(t);
      if (fine && ptr.on) {
        // spring-follow droplet, stretched along its velocity
        blob.vx += (ptr.x - blob.x) * 0.16; blob.vy += (ptr.y - blob.y) * 0.16;
        blob.vx *= 0.62; blob.vy *= 0.62;
        blob.x += blob.vx; blob.y += blob.vy;
        const v = Math.min(Math.hypot(blob.vx, blob.vy), 40);
        const ang = Math.atan2(blob.vy, blob.vx) * 57.2958;
        const st = v / 40 * 0.45;
        cur.style.transform = `translate(${blob.x}px,${blob.y}px) rotate(${ang}deg) scale(${1 + st * 0.6},${1 - st * 0.4})`;
      }
      raf = requestAnimationFrame(loop);
    };

    const releaseMagnet = () => { if (magnet) { magnet.style.transform = ''; magnet = null; } };

    const onMove = e => {
      if (e.pointerType === 'touch') return;
      if (!ptr.on) { blob.x = e.clientX; blob.y = e.clientY; }
      ptr.x = e.clientX; ptr.y = e.clientY; ptr.on = true;
      cur.classList.add('live'); dot.classList.add('live');
      dot.style.transform = `translate(${ptr.x}px,${ptr.y}px)`;
      root.style.setProperty('--px', `${ptr.x}px`); root.style.setProperty('--py', `${ptr.y}px`);
      const t = e.target instanceof Element ? e.target : null;
      cur.classList.toggle('lock', !!t?.closest('a, button, input, select, textarea, .chip-s, .tag, label'));
      const m = t?.closest('.btn, .nav-cta, .copy-btn');
      if (m !== magnet) releaseMagnet();
      if (m && !reduced) {
        magnet = m;
        const b = m.getBoundingClientRect();
        const dx = (ptr.x - (b.left + b.width / 2)) * 0.22, dy = (ptr.y - (b.top + b.height / 2)) * 0.3;
        m.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`;
      }
    };
    const onLeave = () => { ptr.on = false; cur.classList.remove('live'); dot.classList.remove('live'); releaseMagnet(); };
    const onDown = e => {
      cur.classList.add('press');
      if (!reduced) waves.push({ x: e.clientX, y: e.clientY, r: 4, l: 1 });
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
      <div className="cur" ref={curRef} aria-hidden="true"><i /></div>
      <div className="cur-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
}
