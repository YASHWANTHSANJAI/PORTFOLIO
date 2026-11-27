import { profile } from '../data.js';

const COILS = Array.from({ length: 14 }, (_, i) => (i * 360) / 14);

function Reactor() {
  return (
    <div className="reactor" role="img" aria-label="Animated YS reactor emblem">
      <div className="frame" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="ro tl"><b>{profile.name}</b>Engineer · ECE</div>
      <div className="ro tr"><b>● Online</b>Core stable</div>
      <div className="ro bl"><b>ECE / 2029</b>Mark I</div>
      <div className="ro br"><b>Building &amp; learning</b>Output 100%</div>
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <defs>
          <radialGradient id="coreG">
            <stop offset="0" stopColor="#ffffff" /><stop offset=".35" stopColor="#c8f5ff" />
            <stop offset=".7" stopColor="#5fd4ff" /><stop offset="1" stopColor="#1b7fb0" stopOpacity=".1" />
          </radialGradient>
          <radialGradient id="haloG">
            <stop offset=".3" stopColor="#5fd4ff" stopOpacity=".35" /><stop offset="1" stopColor="#5fd4ff" stopOpacity="0" />
          </radialGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <circle cx="200" cy="200" r="150" fill="url(#haloG)" />
        <g className="r-slow" fill="none" stroke="#5fd4ff">
          <circle cx="200" cy="200" r="196" strokeOpacity=".28" strokeDasharray="1 7" />
          <circle cx="200" cy="200" r="184" strokeOpacity=".14" />
          <path d="M200 4v14M200 382v14M4 200h14M382 200h14" strokeOpacity=".6" strokeWidth="2" />
        </g>
        <g className="r-mid" fill="none" strokeLinecap="round">
          <circle cx="200" cy="200" r="168" stroke="#5fd4ff" strokeWidth="3" strokeDasharray="150 906" filter="url(#glow)" />
          <circle cx="200" cy="200" r="168" stroke="#ff3b4e" strokeWidth="3" strokeDasharray="46 1010" strokeDashoffset="-520" />
          <circle cx="200" cy="200" r="168" stroke="#5fd4ff" strokeWidth="1" strokeOpacity=".35" strokeDasharray="300 756" strokeDashoffset="-700" />
        </g>
        <g className="r-coil">
          {COILS.map(a => (
            <rect key={a} x="191" y="58" width="18" height="30" fill="rgba(95,212,255,.14)" stroke="#5fd4ff" strokeOpacity=".7" transform={`rotate(${a} 200 200)`} />
          ))}
        </g>
        <g className="r-fast" fill="none" stroke="#b5f0ff">
          <circle cx="200" cy="200" r="104" strokeOpacity=".5" strokeDasharray="2 4" />
          <circle cx="200" cy="200" r="96" strokeWidth="2" strokeDasharray="60 90" strokeOpacity=".9" filter="url(#glow)" />
        </g>
        <g className="r-core">
          <circle cx="200" cy="200" r="80" fill="url(#coreG)" filter="url(#glow)" />
          <circle cx="200" cy="200" r="62" fill="none" stroke="#04131c" strokeOpacity=".25" />
          <text x="200" y="217" textAnchor="middle" className="r-text">YS</text>
        </g>
      </svg>
    </div>
  );
}

export default function Hero({ resume }) {
  return (
    <section className="hero" id="home">
      <div>
        <div className="eyebrow"><i />Electronics &amp; Communication Engineering</div>
        <h1>I don’t stop at <em>how.</em><span>I chase the why.</span></h1>
        <p className="hero-copy">{profile.intro}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">Explore my work <span aria-hidden="true">↘</span></a>
          {resume && <a className="btn" href="/resume.pdf" download>Download résumé</a>}
          <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-meta"><span>● Currently studying</span><span>ECE · Class of 2029</span><span>Curiosity → Engineering</span></div>
      </div>
      <Reactor />
    </section>
  );
}
