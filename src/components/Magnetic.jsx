import React, { useRef } from 'react';
import { gsap } from '../lib/gsap';

export default function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null);

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    gsap.to(ref.current, { x, y, duration: 0.4, ease: 'power3.out' });
  };
  const leave = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)' });

  return (
    <span className={`magnetic ${className}`} ref={ref} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </span>
  );
}
