import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { profile, sections } from '../data.js';

const istTime = () => new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata' });

/** Hex-cell monogram made of seven nano cells. */
function Mark() {
  const cells = [[17, 17], [17, 8], [24.8, 12.5], [24.8, 21.5], [17, 26], [9.2, 21.5], [9.2, 12.5]];
  const hex = (x, y, s) => Array.from({ length: 6 }, (_, i) => {
    const a = Math.PI / 3 * i + Math.PI / 6;
    return `${(x + Math.cos(a) * s).toFixed(2)},${(y + Math.sin(a) * s).toFixed(2)}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 34 34" aria-hidden="true">
      <defs>
        <linearGradient id="mk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe3a3" /><stop offset=".5" stopColor="#f2c14e" /><stop offset="1" stopColor="#d61f30" />
        </linearGradient>
      </defs>
      <g className="bh">
        {cells.slice(1).map(([x, y], i) => <polygon key={i} points={hex(x, y, 4.3)} fill="none" stroke="url(#mk)" strokeWidth="1.2" opacity={0.55 + (i % 3) * 0.15} />)}
      </g>
      <polygon points={hex(17, 17, 4.6)} fill="url(#mk)" />
    </svg>
  );
}

export default function Navbar({ active, progress }) {
  const [time, setTime] = useState(istTime);
  const linksRef = useRef(null);
  const [blob, setBlob] = useState({ left: 0, width: 0, on: false });

  useEffect(() => {
    const t = setInterval(() => setTime(istTime()), 1000);
    return () => clearInterval(t);
  }, []);

  // liquid indicator slides to the active link
  useLayoutEffect(() => {
    const place = () => {
      const el = linksRef.current?.querySelector('a.active');
      if (!el) return setBlob(b => ({ ...b, on: false }));
      setBlob({ left: el.offsetLeft, width: el.offsetWidth, on: true });
      const box = linksRef.current;
      if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  return (
    <>
      <header className="topbar">
        <nav className="nav wrap" aria-label="Main navigation" style={{ '--sp': `${progress}%` }}>
          <a className="brand" href="#home" aria-label={`${profile.name}, home`}>
            <Mark />
            <b>{profile.name}</b><small>YS·NANO</small>
          </a>
          <div className="nav-links" ref={linksRef}>
            <span className="nav-blob" style={{ left: blob.left, width: blob.width, opacity: blob.on ? 1 : 0 }} aria-hidden="true" />
            {sections.slice(1).map(([id, num, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}><i>{num}</i>{label}</a>
            ))}
          </div>
          <div className="clock">IST <b>{time}</b></div>
        </nav>
      </header>

      <nav className="gauge" aria-label="Section progress" style={{ '--sp': `${progress}%` }}>
        <div className="tube"><i /></div>
        <div className="gauge-dots">
          {sections.map(([id, num, label]) => (
            <a key={id} href={`#${id}`} aria-label={label} className={active === id ? 'active' : ''}>
              <span>{num} · {label.toUpperCase()}</span>
            </a>
          ))}
        </div>
        <output>{Math.round(progress)}%</output>
      </nav>
    </>
  );
}
