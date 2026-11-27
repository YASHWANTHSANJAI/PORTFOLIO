import { useEffect, useState } from 'react';
import { sections } from './data.js';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Which section is on screen + overall scroll progress (0–100). */
export function useScrollState() {
  const [state, setState] = useState({ active: 'home', progress: 0 });
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
      let active = 'home';
      for (const [id] of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) active = id;
      }
      setState(s => (s.active === active && Math.abs(s.progress - progress) < 0.5 ? s : { active, progress }));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return state;
}

/** Fades + scan-sweeps every .reveal element as it enters the viewport. */
export function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll('.reveal')];
    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 70}ms`; io.observe(el); });
    return () => io.disconnect();
  }, []);
}

/** True once a resume.pdf has been added to /public. */
export function useResumeAvailable() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    fetch('/resume.pdf', { method: 'HEAD' })
      .then(r => setOk(r.ok && /pdf/i.test(r.headers.get('content-type') || '')))
      .catch(() => {});
  }, []);
  return ok;
}
