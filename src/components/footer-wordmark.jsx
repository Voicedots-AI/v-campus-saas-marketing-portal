import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function FooterWordmark() {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [ripples, setRipples] = useState([]);
  const pointer = useRef(null), lastEmission = useRef(0), sequence = useRef(0);
  const emit = useCallback(() => {
    if (!pointer.current) return;
    lastEmission.current = performance.now();
    const wave = { ...pointer.current, id: ++sequence.current };
    setRipples(previous => [...previous.slice(-4), wave]);
  }, []);
  useEffect(() => {
    if (!hovered || reduced) return;
    const timer = window.setInterval(emit, 900);
    return () => window.clearInterval(timer);
  }, [hovered, reduced, emit]);
  function track(event, entering = false) {
    if (event.pointerType !== 'mouse' || reduced) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointer.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, radius: Math.min(520, Math.hypot(bounds.width, bounds.height)) };
    if (entering) setHovered(true);
    if (entering || performance.now() - lastEmission.current > 300) emit();
  }
  function stop() { setHovered(false); pointer.current = null; }
  return <div className="footer-wordmark" aria-hidden="true" onPointerEnter={event => track(event, true)} onPointerMove={track} onPointerLeave={stop} onPointerCancel={stop}>
    <span className="footer-wordmark-ink">v campus</span>
    {!reduced && ripples.map(wave => <motion.span key={wave.id} className="footer-water-ripple"
      style={{ '--ripple-x': `${wave.x}px`, '--ripple-y': `${wave.y}px` }}
      initial={{ '--ripple-radius': '0px', opacity: 0 }}
      animate={{ '--ripple-radius': `${wave.radius}px`, opacity: [0, .34, .24, 0] }}
      transition={{ duration: 3.2, ease: 'linear' }}
      onAnimationComplete={() => setRipples(previous => previous.filter(item => item.id !== wave.id))}
    ><span className="footer-water-highlight">v campus</span></motion.span>)}
  </div>;
}
