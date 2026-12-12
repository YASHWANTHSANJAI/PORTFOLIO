import { projects } from '../data.js';
import SectionHead from './SectionHead.jsx';

/* ── Animated product scenes (one per project) ─────────────── */
function BlindGuardScene() {
  return (
    <svg viewBox="0 0 480 400" aria-hidden="true">
      <path className="sc-dim" d="M170 0v400M310 0v400" strokeDasharray="14 16" />
      <path className="sc-dim" d="M60 0v400M420 0v400" />
      {/* blind-spot cones */}
      <path className="bg-cone" d="M200 250 L118 196 Q100 258 118 320 Z" />
      <path d="M280 250 L362 196 Q380 258 362 320 Z" fill="rgba(212,176,106,.06)" stroke="rgba(212,176,106,.3)" />
      <circle className="bg-ping" cx="200" cy="250" r="22" />
      <circle className="bg-ping d2" cx="200" cy="250" r="22" />
      <circle className="bg-ping" cx="280" cy="250" r="22" />
      {/* truck, top-down */}
      <rect className="sc-line" x="207" y="78" width="66" height="56" rx="10" />
      <path className="sc-line" d="M215 92h50" opacity=".6" />
      <rect className="sc-line" x="200" y="142" width="80" height="196" rx="6" />
      <path className="sc-dim" d="M210 170h60M210 200h60M210 230h60M210 290h60M210 320h60" />
      <circle className="sc-gold" cx="200" cy="250" r="4" /><circle className="sc-gold" cx="280" cy="250" r="4" />
      {/* car entering the blind spot */}
      <g className="bg-car">
        <rect x="108" y="240" width="42" height="68" rx="10" fill="rgba(236,235,231,.06)" stroke="rgba(236,235,231,.55)" strokeWidth="1.4" />
        <rect x="114" y="252" width="30" height="14" rx="4" fill="rgba(236,235,231,.12)" />
      </g>
      {/* alert readout */}
      <g className="bg-alert">
        <rect x="24" y="336" width="200" height="46" rx="10" fill="rgba(181,23,47,.16)" stroke="#e0344c" />
        <circle className="sc-red" cx="44" cy="359" r="5" />
        <text x="58" y="355" className="sc-txt" fill="#ecd6a4" style={{ fill: '#ecd6a4' }}>OBJECT IN BLIND SPOT</text>
        <text x="58" y="371" className="sc-txt">0.8 m · BUZZER + LIGHT</text>
      </g>
      <text x="456" y="372" textAnchor="end" className="sc-txt">ULTRASONIC · ×2</text>
    </svg>
  );
}

function SwachhFlushScene() {
  const steps = [['DETECT', 80], ['VACATED', 187], ['FLUSH', 293], ['SANITISE', 400]];
  return (
    <svg viewBox="0 0 480 400" aria-hidden="true">
      <rect className="sc-line" x="196" y="54" width="88" height="40" rx="8" />
      <text x="240" y="79" textAnchor="middle" className="sc-txt">IR SENSOR</text>
      <path className="sf-beam" d="M222 96v96M258 96v96" strokeWidth="1.4" />
      <g className="sf-user">
        <circle cx="240" cy="148" r="13" fill="rgba(236,235,231,.1)" stroke="rgba(236,235,231,.6)" strokeWidth="1.4" />
        <path d="M216 196q0-26 24-26t24 26" fill="rgba(236,235,231,.06)" stroke="rgba(236,235,231,.6)" strokeWidth="1.4" />
      </g>
      <path className="sc-line" d="M176 206h128q-4 52-64 58q-60-6-64-58z" />
      <path className="sc-dim" d="M200 264h80v14h-80z" />
      <path className="sf-drop" d="M226 120c3 5 5 8 5 10a5 5 0 01-10 0c0-2 2-5 5-10z" />
      <path className="sf-drop" style={{ animationDelay: '.25s' }} d="M240 116c3 5 5 8 5 10a5 5 0 01-10 0c0-2 2-5 5-10z" />
      <path className="sf-drop" style={{ animationDelay: '.5s' }} d="M254 120c3 5 5 8 5 10a5 5 0 01-10 0c0-2 2-5 5-10z" />
      <path className="sc-dim" d="M80 330H400" strokeWidth="2" />
      <path className="sf-prog" d="M80 330H400" strokeWidth="2" style={{ strokeDasharray: 320, strokeDashoffset: 320 }} />
      {steps.map(([t, x], i) => (
        <g className="sf-step" key={t} style={{ '--sd': `${i * 2}s` }}>
          <circle cx={x} cy="330" r="9" strokeWidth="1.4" />
          <text x={x} y="360" textAnchor="middle" className="sc-txt">{t}</text>
        </g>
      ))}
    </svg>
  );
}

function OptimusScene() {
  const bars = Array.from({ length: 40 }, (_, i) => i * 9);
  return (
    <svg viewBox="0 0 480 400" aria-hidden="true">
      <defs>
        <radialGradient id="orbG" cx="38%" cy="32%">
          <stop offset="0" stopColor="#f6e6c0" /><stop offset=".35" stopColor="#d4b06a" />
          <stop offset=".75" stopColor="#b5172f" /><stop offset="1" stopColor="#4a0812" />
        </radialGradient>
      </defs>
      {bars.map((a, i) => (
        <g key={a} transform={`rotate(${a} 240 160)`}>
          <rect className="op-bar" x="238.5" y="80" width="3" height="20" rx="1.5" style={{ animationDelay: `${-((i * 37) % 12) / 10}s`, opacity: 0.35 + (i % 4) * 0.15 }} />
        </g>
      ))}
      <circle className="op-orb" cx="240" cy="160" r="46" fill="url(#orbG)" />
      <text x="240" y="244" textAnchor="middle" className="sc-txt" style={{ animation: 'blink 1.8s infinite' }}>● LISTENING</text>
      <g className="op-l1">
        <rect x="230" y="270" width="210" height="36" rx="12" fill="rgba(236,235,231,.07)" stroke="rgba(255,255,255,.14)" />
        <text x="248" y="293" className="sc-txt" style={{ fill: '#ecebe7', fontFamily: 'Inter, sans-serif', fontSize: 13, letterSpacing: 0 }}>“Open YouTube”</text>
      </g>
      <g className="op-l2">
        <rect x="40" y="318" width="250" height="36" rx="12" fill="rgba(181,23,47,.14)" stroke="rgba(224,52,76,.5)" />
        <text x="58" y="341" className="sc-txt" style={{ fill: '#ecd6a4', fontFamily: 'Inter, sans-serif', fontSize: 13, letterSpacing: 0 }}>Opening YouTube for you.</text>
      </g>
    </svg>
  );
}

function ScamShieldScene() {
  const t = { fontFamily: 'Inter, sans-serif', fontSize: 13.5, letterSpacing: 0 };
  return (
    <svg viewBox="0 0 480 400" aria-hidden="true">
      <rect x="100" y="56" width="280" height="160" rx="18" fill="rgba(236,235,231,.04)" stroke="rgba(255,255,255,.16)" />
      <text x="122" y="86" className="sc-txt">SMS · UNKNOWN SENDER</text>
      <text x="122" y="122" style={{ ...t, fill: '#ecebe7' }}>Your bank KYC expires today.</text>
      <text x="122" y="146" style={{ ...t, fill: '#ecebe7' }}>Update now or your account</text>
      <text x="122" y="170" style={t}><tspan fill="#ecebe7">will be blocked: </tspan><tspan className="ss-link" textDecoration="underline">bit.ly/kyc-upd8</tspan></text>
      <rect className="ss-scan" x="100" y="100" width="280" height="2" fill="#d4b06a" opacity=".9" />
      <g className="ss-verdict">
        <rect x="100" y="240" width="280" height="70" rx="16" fill="rgba(181,23,47,.14)" stroke="#e0344c" />
        <path d="M134 254l15 6v10c0 10-7 16-15 20-8-4-15-10-15-20v-10z" fill="rgba(224,52,76,.25)" stroke="#e0344c" strokeWidth="1.5" />
        <path d="M128 268l12 12M140 268l-12 12" stroke="#ecd6a4" strokeWidth="2" strokeLinecap="round" transform="translate(0 -2)" />
        <text x="166" y="270" style={{ ...t, fill: '#ecd6a4', fontWeight: 600, fontSize: 15 }}>Likely a scam</text>
        <text x="166" y="292" style={{ ...t, fill: '#a3a29d', fontSize: 12.5 }}>Don’t click the link or share an OTP.</text>
      </g>
      <text x="240" y="352" textAnchor="middle" className="sc-txt">VERDICT READ ALOUD · CAUTIOUS BY DEFAULT</text>
    </svg>
  );
}

function BookCycleScene() {
  const chips = [['DONATE', 70], ['EXCHANGE', 190], ['SELL', 310]];
  return (
    <svg viewBox="0 0 480 400" aria-hidden="true">
      <circle className="sc-dim" cx="240" cy="150" r="104" />
      <g className="bc-orbit">
        <circle cx="240" cy="150" r="104" fill="none" stroke="rgba(212,176,106,.55)" strokeWidth="1.4" strokeDasharray="60 120 14 120" />
        <path d="M344 150l-7-7m7 7l-7 7" stroke="#d4b06a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M136 150l7 7m-7-7l7-7" stroke="#e0344c" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>
      <g className="bc-book">
        <rect className="sc-line" x="196" y="104" width="88" height="92" rx="6" />
        <path className="sc-line" d="M214 104v92" />
        <path className="sc-dim" d="M228 128h42M228 144h42M228 160h28" />
        <rect x="196" y="104" width="18" height="92" rx="6" fill="rgba(181,23,47,.35)" />
      </g>
      <g className="bc-tag">
        <rect x="300" y="86" width="104" height="30" rx="8" fill="rgba(212,176,106,.1)" stroke="rgba(212,176,106,.5)" />
        <text x="352" y="106" textAnchor="middle" className="sc-txt" style={{ fill: '#ecd6a4' }}>COND · GOOD</text>
      </g>
      {chips.map(([t, x], i) => (
        <g className="bc-chip" key={t} style={{ '--sd': `${i * 2}s` }}>
          <rect x={x} y="290" width="100" height="34" rx="17" strokeWidth="1.2" />
          <text x={x + 50} y="311" textAnchor="middle" className="sc-txt">{t}</text>
        </g>
      ))}
      <path className="sc-dim" d="M60 354H420" strokeDasharray="3 7" />
      <g className="bc-parcel">
        <rect x="52" y="342" width="22" height="20" rx="3" fill="rgba(212,176,106,.18)" stroke="#d4b06a" />
        <path d="M52 350h22M63 342v20" stroke="#d4b06a" strokeWidth="1" />
      </g>
      <text x="240" y="386" textAnchor="middle" className="sc-txt">OWNER SETS PRICE · SHIPPED BY PARCEL</text>
    </svg>
  );
}

function SeniorConnectScene() {
  const t = { fontFamily: 'Inter, sans-serif', fontSize: 13, letterSpacing: 0 };
  return (
    <svg viewBox="0 0 480 400" aria-hidden="true">
      <path className="sc-dim" d="M96 70H384" strokeDasharray="4 8" />
      <circle className="sc-dim" cx="84" cy="70" r="16" /><circle className="sc-gold" cx="84" cy="70" r="5" />
      <circle className="sc-dim" cx="396" cy="70" r="16" /><circle className="sc-red" cx="396" cy="70" r="5" />
      <circle className="cn-pulse" cx="96" cy="70" r="4" />
      <circle className="cn-pulse d2" cx="96" cy="70" r="4" />
      <text x="84" y="104" textAnchor="middle" className="sc-txt">JUNIOR</text>
      <text x="396" y="104" textAnchor="middle" className="sc-txt">SENIOR</text>
      <g className="cn-q">
        <rect x="40" y="128" width="270" height="56" rx="14" fill="rgba(236,235,231,.06)" stroke="rgba(255,255,255,.16)" />
        <text x="58" y="150" className="sc-txt">DOUBT · ECE · YEAR 1</text>
        <text x="58" y="171" style={{ ...t, fill: '#ecebe7' }}>How do I start learning Verilog?</text>
      </g>
      <g className="cn-a">
        <rect x="150" y="204" width="290" height="74" rx="14" fill="rgba(181,23,47,.14)" stroke="rgba(224,52,76,.55)" />
        <text x="168" y="226" className="sc-txt" style={{ fill: '#ecd6a4' }}>SENIOR · YEAR 3</text>
        <text x="168" y="248" style={{ ...t, fill: '#ecebe7' }}>Start with gates, then write a</text>
        <text x="168" y="266" style={{ ...t, fill: '#ecebe7' }}>counter and simulate it.</text>
        <g className="cn-best"><rect x="342" y="212" width="90" height="20" rx="10" fill="rgba(212,176,106,.2)" stroke="#d4b06a" />
          <text x="387" y="226" textAnchor="middle" className="sc-txt" style={{ fill: '#ecd6a4', fontSize: 9.5 }}>✓ BEST ANSWER</text></g>
      </g>
      <g className="cn-vote">
        <path d="M60 322l10-14 10 14z" fill="#d4b06a" />
        <text x="90" y="321" className="sc-txt" style={{ fill: '#ecd6a4' }}>UPVOTED</text>
      </g>
      <g className="cn-slot">
        <rect x="236" y="300" width="204" height="40" rx="12" fill="rgba(212,176,106,.1)" stroke="rgba(212,176,106,.5)" />
        <text x="256" y="325" className="sc-txt" style={{ fill: '#ecd6a4' }}>CALL SLOT · 6:30 PM</text>
        <circle cx="420" cy="320" r="5" className="sc-gold" />
      </g>
      <text x="240" y="376" textAnchor="middle" className="sc-txt">ANONYMOUS DOUBTS · BADGES · LEADERBOARD</text>
    </svg>
  );
}

function NoteVaultScene() {
  const t = { fontFamily: 'Inter, sans-serif', fontSize: 12.5, letterSpacing: 0 };
  const lines = [
    [100, 8], [122, 6], [148, 8], [170, 5], [194, 7], [216, 4], [238, 6],
  ];
  return (
    <svg viewBox="0 0 480 400" aria-hidden="true">
      <rect x="50" y="44" width="236" height="232" rx="12" fill="rgba(236,235,231,.04)" stroke="rgba(255,255,255,.16)" />
      <text x="70" y="70" className="sc-txt">NOTES · SEM 4 · SIGNALS</text>
      {lines.map(([y, n]) => (
        <path key={y} d={`M70 ${y}q9-9 18 0${'t18 0'.repeat(n - 1)}`} fill="none" stroke="rgba(236,235,231,.42)" strokeWidth="1.6" strokeLinecap="round" />
      ))}
      <rect className="nv-hl" x="88" y="136" width="74" height="22" rx="4" />
      <rect className="nv-scan" x="50" y="84" width="236" height="2" fill="#d4b06a" />
      <g className="nv-search">
        <rect x="312" y="52" width="130" height="30" rx="15" fill="rgba(236,235,231,.05)" stroke="rgba(212,176,106,.5)" />
        <text x="330" y="72" style={{ ...t, fill: '#ecd6a4' }}>fourier</text>
      </g>
      <g className="nv-res">
        <rect x="312" y="96" width="130" height="62" rx="10" fill="rgba(181,23,47,.14)" stroke="rgba(224,52,76,.55)" />
        <text x="326" y="116" className="sc-txt" style={{ fill: '#ecd6a4' }}>MATCH · PAGE 3</text>
        <text x="326" y="138" style={{ ...t, fill: '#ecebe7' }}>Fourier transform</text>
        <text x="326" y="152" style={{ ...t, fill: '#a3a29d', fontSize: 11 }}>found in handwriting</text>
      </g>
      <g className="nv-bubble">
        <rect x="70" y="302" width="340" height="52" rx="14" fill="rgba(212,176,106,.1)" stroke="rgba(212,176,106,.5)" />
        <text x="90" y="324" className="sc-txt" style={{ fill: '#ecd6a4' }}>AI TUTOR · EXPLAINS IN YOUR LANGUAGE</text>
        <text x="90" y="343" style={{ ...t, fill: '#ecebe7' }}>Unclear words are flagged, never guessed.</text>
      </g>
      <text x="240" y="384" textAnchor="middle" className="sc-txt">OCR ON DEVICE · EXAM LAB · SHARED LIBRARY</text>
    </svg>
  );
}

function CampusFixScene() {
  const t = { fontFamily: 'Inter, sans-serif', fontSize: 13, letterSpacing: 0 };
  const rows = [['Wi-Fi down on 2nd floor', '9d', '#e0344c'], ['Water leaking from tap', '3d', '#d4b06a'], ['Study table wobbling', '1d', '#a3a29d']];
  return (
    <svg viewBox="0 0 480 400" aria-hidden="true">
      <rect x="60" y="40" width="360" height="124" rx="16" fill="rgba(236,235,231,.05)" stroke="rgba(255,255,255,.16)" />
      <text x="82" y="64" className="sc-txt">BOYS HOSTEL A · ROOM 214</text>
      <rect x="82" y="82" width="64" height="64" rx="10" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.2)" />
      <g className="nf-fan">
        <ellipse cx="114" cy="98" rx="5" ry="12" fill="rgba(212,176,106,.55)" />
        <ellipse cx="114" cy="98" rx="5" ry="12" fill="rgba(212,176,106,.55)" transform="rotate(120 114 114)" />
        <ellipse cx="114" cy="98" rx="5" ry="12" fill="rgba(212,176,106,.55)" transform="rotate(240 114 114)" />
      </g>
      <circle cx="114" cy="114" r="4" className="sc-red" />
      <text x="162" y="112" style={{ ...t, fill: '#ecebe7', fontSize: 15 }}>Ceiling fan not working</text>
      <text x="162" y="132" style={{ ...t, fill: '#a3a29d', fontSize: 12 }}>photo attached</text>
      <g textAnchor="end" style={{ font: '600 30px var(--mono)', letterSpacing: '.02em' }}>
        <text x="404" y="120" className="nf-d nf-d0" fill="#ecd6a4">0d</text>
        <text x="404" y="120" className="nf-d nf-d1" fill="#d4b06a">3d</text>
        <text x="404" y="120" className="nf-d nf-d2" fill="#e0344c">7d</text>
        <text x="404" y="120" className="nf-d nf-d3" fill="#ecd6a4">4d</text>
      </g>
      <text x="404" y="140" textAnchor="end" className="sc-txt nf-l1">DAYS PENDING</text>
      <text x="404" y="140" textAnchor="end" className="sc-txt nf-l2" style={{ fill: '#ecd6a4' }}>DAYS TO CLOSE</text>
      <path className="sc-dim" d="M110 210H370" strokeWidth="2" />
      <path className="nf-prog" d="M110 210H370" strokeWidth="2" style={{ strokeDasharray: 260, strokeDashoffset: 260 }} />
      {[['OPEN', 110, 'nf-c1'], ['IN PROGRESS', 240, 'nf-c2'], ['RESOLVED', 370, 'nf-c3']].map(([l, x, c]) => (
        <g className={`nf-c ${c}`} key={l}>
          <circle cx={x} cy="210" r="9" strokeWidth="1.4" />
          <text x={x} y="240" textAnchor="middle" className="sc-txt">{l}</text>
        </g>
      ))}
      {rows.map(([title, d, col], i) => (
        <g className="nf-row" key={title} style={{ '--sd': `${i * 0.25}s` }}>
          <rect x="60" y={268 + i * 34} width="360" height="28" rx="8" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.12)" />
          <text x="76" y={286 + i * 34} style={{ ...t, fill: '#cfcdc7', fontSize: 12.5 }}>{title}</text>
          <text x="404" y={286 + i * 34} textAnchor="end" className="sc-txt" style={{ fill: col }}>{d} PENDING</text>
        </g>
      ))}
      <text x="240" y="386" textAnchor="middle" className="sc-txt">PUBLIC DAYS-PENDING · STUDENT · STAFF · WARDEN</text>
    </svg>
  );
}

const SCENES = { radar: BlindGuardScene, ir: SwachhFlushScene, wave: OptimusScene, shield: ScamShieldScene, book: BookCycleScene, connect: SeniorConnectScene, vault: NoteVaultScene, fix: CampusFixScene };

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <SectionHead num="03" label="Projects" title={['Things', <><em>I’ve built</em></>]}
          note="From embedded hardware that keeps people safe to software that protects, connects and helps them." />
        <div className="cases">
          {projects.map((p, i) => {
            const Scene = SCENES[p.viz];
            const [code, desc] = p.code.split(' // ');
            return (
              <article key={p.name} className={`case reveal${i % 2 ? ' flip' : ''}`}>
                <div className="case-visual">
                  <span className="scene-tag">{desc} · live demo</span>
                  <Scene />
                </div>
                <div className="case-body">
                  <div className="case-top"><b>{String(i + 1).padStart(2, '0')}</b>/ {String(projects.length).padStart(2, '0')}
                    <span className="case-status"><i />{p.status}</span>
                  </div>
                  <p className="case-code">{code.replace('MOD-', 'PROJECT ')}</p>
                  <h3>{p.name}</h3>
                  <p className="case-sub">{p.sub}</p>
                  <dl className="case-points">
                    {p.points.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                  </dl>
                  <div className="case-foot">
                    <div className="tags">{p.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
                    <div className="d-links">
                      {p.live && <a className="d-link" href={p.live} target="_blank" rel="noopener noreferrer">Live site <span aria-hidden="true">↗</span></a>}
                      {p.link
                        ? <a className="d-link" href={p.link} target="_blank" rel="noopener noreferrer">View on GitHub <span aria-hidden="true">↗</span></a>
                        : <span className="d-link muted">Hardware build</span>}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
