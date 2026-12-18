import React, { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

/** Fixed, scroll-reactive background: drifting dot grid, orbit rings, floating marks, colour-shifting glow. */
export default function Backdrop() {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const st = { start: 0, end: 'max', scrub: 1.2 };

      gsap.to('.bd-grid', { y: -460, ease: 'none', scrollTrigger: { ...st, scrub: true } });
      gsap.to('.bd-ring.r1', { rotation: 420, yPercent: -40, ease: 'none', scrollTrigger: st });
      gsap.to('.bd-ring.r2', { rotation: -300, yPercent: 60, ease: 'none', scrollTrigger: st });
      gsap.utils.toArray('.bd-mark').forEach((el, i) => {
        gsap.to(el, { y: (i % 2 ? -1 : 1) * (260 + i * 90), rotation: 180 + i * 60, ease: 'none', scrollTrigger: st });
      });

      // glow wanders & changes colour as the story progresses
      gsap.timeline({ scrollTrigger: st })
        .to('.ambient i:nth-child(1)', { x: '55vw', y: '38vh', ease: 'none', duration: 1 }, 0)
        .to('.ambient i:nth-child(1)', { x: '8vw', y: '85vh', ease: 'none', duration: 1 }, 1)
        .to('.ambient i:nth-child(2)', { x: '-50vw', y: '-30vh', ease: 'none', duration: 1 }, 0)
        .to('.ambient i:nth-child(2)', { x: '-10vw', y: '-70vh', ease: 'none', duration: 1 }, 1)
        .to('.ambient i:nth-child(3)', { x: '-40vw', y: '30vh', ease: 'none', duration: 2 }, 0);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div className="backdrop" ref={root} aria-hidden="true">
      <div className="bd-grid-wrap"><div className="bd-grid" /></div>
      <div className="bd-ring r1" />
      <div className="bd-ring r2" />
      <span className="bd-mark m1">+</span>
      <span className="bd-mark m2">○</span>
      <span className="bd-mark m3">+</span>
      <span className="bd-mark m4">△</span>
      <span className="bd-mark m5">+</span>
    </div>
  );
}
