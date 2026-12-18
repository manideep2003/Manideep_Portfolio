import React, { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

export default function Preloader({ onReveal, onDone }) {
  const root = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const counter = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from('.pre-name span', { yPercent: 110, duration: 0.9, ease: 'power4.out', stagger: 0.08 }, 0)
        .to(counter, {
          v: 100,
          duration: reduced ? 0.4 : 2.1,
          ease: 'power2.inOut',
          onUpdate: () => setCount(Math.round(counter.v)),
        }, 0)
        .to('.pre-bar-fill', { scaleX: 1, duration: reduced ? 0.4 : 2.1, ease: 'power2.inOut' }, 0)
        .to('.pre-inner', { opacity: 0, y: -30, duration: 0.5, ease: 'power2.in' }, '+=0.15')
        .to(root.current, { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '>-0.1')
        .add(() => onReveal(), '>-0.55')
        .add(() => onDone(), '>');
    }, root);
    return () => ctx.revert();
  }, [onReveal, onDone]);

  return (
    <div className="preloader" ref={root}>
      <div className="pre-inner">
        <div className="pre-top">
          <span>Portfolio</span>
          <span>2026 — Edition</span>
        </div>
        <h1 className="pre-name">
          <div><span>Manideep</span></div>
          <div><span>Reddy Sripathi</span></div>
        </h1>
        <div className="pre-bottom">
          <div className="pre-bar"><div className="pre-bar-fill" /></div>
          <div className="pre-count">{String(count).padStart(3, '0')}</div>
        </div>
      </div>
    </div>
  );
}
