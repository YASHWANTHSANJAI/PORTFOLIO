import { useRef } from 'react';

/**
 * HUD panel: corner brackets, scan sweep on reveal and a pointer spotlight.
 * Props: as (tag), spot (spotlight on hover), reveal (animate in), className.
 */
export default function Panel({ as: Tag = 'div', spot = true, reveal = true, className = '', children, ...rest }) {
  const ref = useRef(null);
  const onMove = e => {
    const el = ref.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    el.style.setProperty('--cx', `${e.clientX - b.left}px`);
    el.style.setProperty('--cy', `${e.clientY - b.top}px`);
  };
  const cls = ['hud', spot && 'spot', reveal && 'reveal', className].filter(Boolean).join(' ');
  return (
    <Tag ref={ref} className={cls} onPointerMove={spot ? onMove : undefined} {...rest}>
      {reveal && <i className="sweep" />}
      {spot && <i className="glow" />}
      {children}
    </Tag>
  );
}
