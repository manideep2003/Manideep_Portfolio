import React, { useRef, useLayoutEffect } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

export default function CountUp({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const fmt = (v) => v.toFixed(decimals) + suffix;
    if (prefersReducedMotion()) {
      el.textContent = fmt(to);
      return;
    }
    const obj = { v: 0 };
    el.textContent = fmt(0);
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        v: to,
        duration: 2,
        ease: 'power2.out',
        onUpdate: () => (el.textContent = fmt(obj.v)),
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });
    return () => ctx.revert();
  }, [to, decimals, suffix]);

  return <span ref={ref}>{to.toFixed(decimals) + suffix}</span>;
}
