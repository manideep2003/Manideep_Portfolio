import React, { useRef, useLayoutEffect, useEffect } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

/**
 * Kinetic headline. Words slide up out of a mask.
 * Wrap a word in *asterisks* for the serif/gradient accent.
 * Pass `ready` (boolean) to play on demand instead of on scroll.
 */
export default function Split({ as: Tag = 'h2', text, className = '', delay = 0, ready }) {
  const ref = useRef(null);
  const tl = useRef(null);
  const onDemand = ready !== undefined;

  useLayoutEffect(() => {
    const words = ref.current.querySelectorAll('.w > span');
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const common = { duration: 1.1, ease: 'power4.out', stagger: 0.05, delay };
      if (onDemand) {
        gsap.set(words, { yPercent: 115, rotate: 5 });
        tl.current = gsap.to(words, { yPercent: 0, rotate: 0, ...common, paused: true });
      } else {
        gsap.from(words, {
          yPercent: 115,
          rotate: 5,
          ...common,
          scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
        });
      }
    }, ref);
    return () => ctx.revert();
  }, [delay, onDemand]);

  useEffect(() => {
    if (onDemand && ready && tl.current) tl.current.play();
  }, [ready, onDemand]);

  const words = text.split(' ').map((raw, i) => {
    const em = raw.includes('*');
    const word = raw.replace(/\*/g, '');
    return (
      <span className="w" key={i}>
        <span className={em ? 'em' : undefined}>{word}</span>
        {' '}
      </span>
    );
  });

  return (
    <Tag ref={ref} className={`split ${className}`} aria-label={text.replace(/\*/g, '')}>
      <span aria-hidden="true">{words}</span>
    </Tag>
  );
}
