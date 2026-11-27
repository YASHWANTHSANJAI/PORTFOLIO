import { useEffect, useState } from 'react';
import { profile, sections } from '../data.js';

const istTime = () => new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata' });

export default function Navbar({ active, progress }) {
  const [time, setTime] = useState(istTime);
  useEffect(() => {
    const t = setInterval(() => setTime(istTime()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <header className="topbar" style={{ '--sp': `${progress}%` }}>
        <nav className="nav wrap" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label={`${profile.name}, home`}>
            <svg viewBox="0 0 30 30" aria-hidden="true">
              <circle cx="15" cy="15" r="13" fill="none" stroke="#5fd4ff" strokeWidth="1.2" strokeDasharray="3 3" />
              <circle cx="15" cy="15" r="8" fill="none" stroke="#5fd4ff" strokeWidth="1.4" />
              <circle cx="15" cy="15" r="4" fill="#b5f0ff" />
            </svg>
            <b>{profile.name}</b><small>YS·MK I</small>
          </a>
          <div className="nav-links">
            {sections.slice(1).map(([id, num, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}><i>{num}</i>{label}</a>
            ))}
          </div>
          <div className="clock">IST <b>{time}</b></div>
        </nav>
      </header>

      <nav className="gauge" aria-label="Section progress">
        {sections.map(([id, num, label]) => (
          <a key={id} href={`#${id}`} aria-label={label} className={active === id ? 'active' : ''}>
            <span>{num} · {label.toUpperCase()}</span>
          </a>
        ))}
        <output>{Math.round(progress)}%</output>
      </nav>
    </>
  );
}
