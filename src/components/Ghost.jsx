import React, { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

/** Oversized outlined word that drifts sideways as its section scrolls past. */
export default function Ghost({ text, reverse = false }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { xPercent: reverse ? -35 : 8 },
        {
          xPercent: reverse ? 8 : -35,
          ease: 'none',
          scrollTrigger: { trigger: ref.current.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    });
    return () => ctx.revert();
  }, [reverse]);
  return <div className="ghost" ref={ref} aria-hidden="true">{text}</div>;
}
