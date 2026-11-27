import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../hooks.js';

const LINES = [
  <>&gt; INITIALIZING <span>YS · MARK I</span> INTERFACE</>,
  <>&gt; LOADING ARSENAL ............ <span className="ok">OK</span></>,
  <>&gt; CALIBRATING SENSORS ........ <span className="ok">OK</span></>,
  <>&gt; ALL SYSTEMS <span>ONLINE</span></>,
];

const seen = () => { try { return sessionStorage.getItem('ys-boot'); } catch { return null; } };
const markSeen = () => { try { sessionStorage.setItem('ys-boot', '1'); } catch { /* storage blocked */ } };

/** Short boot screen, shown once per visit. Click or press any key to skip. */
export default function Boot() {
  const [show] = useState(() => !prefersReducedMotion() && !seen());
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(!show);

  useEffect(() => {
    if (!show) return;
    const timers = LINES.map((_, i) => setTimeout(() => setStep(i + 1), 120 + i * 360));
    const finish = setTimeout(() => setDone(true), 1900);
    const skip = () => setDone(true);
    window.addEventListener('keydown', skip, { once: true });
    return () => { timers.forEach(clearTimeout); clearTimeout(finish); window.removeEventListener('keydown', skip); };
  }, [show]);

  useEffect(() => {
    if (!done) return;
    markSeen();
    const t = setTimeout(() => setGone(true), 600);
    return () => clearTimeout(t);
  }, [done]);

  if (gone) return null;
  return (
    <div id="boot" className={done ? 'done' : ''} aria-hidden="true" onClick={() => setDone(true)}>
      <div className="boot-box">
        {LINES.map((l, i) => <p key={i} className={step > i ? 'on' : ''}>{l}</p>)}
        <div className="boot-bar"><i style={{ width: step > 0 ? '100%' : 0 }} /></div>
        <div className="boot-skip">CLICK ANYWHERE TO SKIP</div>
      </div>
    </div>
  );
}
