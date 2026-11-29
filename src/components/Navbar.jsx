import { useLayoutEffect, useRef, useState } from 'react';
import { profile, sections } from '../data.js';

/** Hex-cell monogram made of seven nano cells. */
export function Mark() {
  const cells = [[17, 8], [24.8, 12.5], [24.8, 21.5], [17, 26], [9.2, 21.5], [9.2, 12.5]];
  const hex = (x, y, s) => Array.from({ length: 6 }, (_, i) => {
    const a = Math.PI / 3 * i + Math.PI / 6;
    return `${(x + Math.cos(a) * s).toFixed(2)},${(y + Math.sin(a) * s).toFixed(2)}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 34 34" aria-hidden="true" width="100%" height="100%">
      <defs>
        <linearGradient id="mk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1dcab" /><stop offset=".55" stopColor="#d4b06a" /><stop offset="1" stopColor="#b5172f" />
        </linearGradient>
      </defs>
      <g className="bh">
        {cells.map(([x, y], i) => <polygon key={i} points={hex(x, y, 4.3)} fill="none" stroke="url(#mk)" strokeWidth="1.1" opacity={0.5 + (i % 3) * 0.18} />)}
      </g>
      <polygon points={hex(17, 17, 4.6)} fill="url(#mk)" />
    </svg>
  );
}

export default function Navbar({ active, progress }) {
  const linksRef = useRef(null);
  const [line, setLine] = useState({ left: 0, width: 0, on: false });

  useLayoutEffect(() => {
    const place = () => {
      const box = linksRef.current;
      const el = box?.querySelector('a.active');
      if (!el) return setLine(b => ({ ...b, on: false }));
      setLine({ left: el.offsetLeft + 13, width: el.offsetWidth - 26, on: true });
      if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  return (
    <header className="topbar">
      <nav className="nav wrap" aria-label="Main navigation" style={{ '--sp': progress }}>
        <a className="brand" href="#home" aria-label={`${profile.name}, home`}>
          <Mark /><b>{profile.name}</b>
        </a>
        <div className="nav-links" ref={linksRef}>
          <span className="nav-line" style={{ left: line.left, width: line.width, opacity: line.on ? 1 : 0 }} aria-hidden="true" />
          {sections.slice(1).map(([id, , label]) => (
            <a key={id} href={`#${id}`} className={`${active === id ? 'active' : ''}${id === 'contact' ? ' only-m' : ''}`}>{label}</a>
          ))}
        </div>
        <a className="nav-cta" href="#contact"><i />Let’s talk</a>
      </nav>
    </header>
  );
}
