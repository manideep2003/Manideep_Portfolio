import React, { useLayoutEffect, useRef } from 'react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { DOTS, MAP } from '../data/worldDots';

gsap.registerPlugin(MotionPathPlugin);

const project = (lon, lat) => [
  ((lon - MAP.LON0) / (MAP.LON1 - MAP.LON0)) * MAP.W,
  ((MAP.LAT1 - lat) / (MAP.LAT1 - MAP.LAT0)) * MAP.H,
];

const CITIES = {
  hyd: { name: 'Hyderabad', lonlat: [78.49, 17.39] },
  twn: { name: 'Taiwan', lonlat: [121.75, 24.75] }, // National Ilan University, Yilan
  mdy: { name: 'Maryland', lonlat: [-76.61, 39.29] }, // UMBC, Baltimore
};
Object.values(CITIES).forEach((c) => (c.xy = project(...c.lonlat)));

const km = ([lo1, la1], [lo2, la2]) => {
  const r = Math.PI / 180;
  const a = Math.sin(((la2 - la1) * r) / 2) ** 2 + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin(((lo2 - lo1) * r) / 2) ** 2;
  return Math.round((2 * 6371 * Math.asin(Math.sqrt(a))) / 100) * 100;
};

/** cubic arc between two projected points; lift > 0 bows upward */
const arc = ([x1, y1], [x2, y2], lift) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const h = Math.hypot(dx, dy) * lift;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx * 0.25).toFixed(1)} ${(y1 + dy * 0.25 - h).toFixed(1)}, ${(x1 + dx * 0.75).toFixed(1)} ${(y1 + dy * 0.75 - h).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};

const LEGS = [
  { key: 'a', from: 'hyd', to: 'twn', lift: 0.32, dur: 2.2, hud: 'Research internship · 2023', cls: 'violet' },
  { key: 'b', from: 'twn', to: 'hyd', lift: -0.22, dur: 1.9, hud: 'Back home · Jan 2024', cls: 'violet soft' },
  { key: 'c', from: 'hyd', to: 'mdy', lift: 0.28, dur: 3.4, hud: 'M.S. at UMBC · Dec 2026', cls: 'lime' },
].map((l) => ({
  ...l,
  d: arc(CITIES[l.from].xy, CITIES[l.to].xy, l.lift),
  dist: km(CITIES[l.from].lonlat, CITIES[l.to].lonlat),
}));

export default function WorldRoute({ compact = false }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const q = (s) => root.current.querySelector(s);
      const trails = LEGS.map((l) => {
        const el = q(`.t-${l.key}`);
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
        return { el, len };
      });
      const hud = q('.map-hud-text');
      const hudDist = q('.map-hud-km');

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.8,
        scrollTrigger: { trigger: root.current, start: 'top 85%', toggleActions: 'play pause resume pause' },
      });
      tl.set('.f-plane', { opacity: 1 });
      LEGS.forEach((l, i) => {
        const path = q(`.r-${l.key}`);
        tl.add(() => {
          hud.textContent = `${CITIES[l.from].name} → ${CITIES[l.to].name} · ${l.hud}`;
          hudDist.textContent = `≈ ${l.dist.toLocaleString()} km`;
        }, '>')
          .to('.f-plane', { motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: true }, duration: l.dur, ease: 'power1.inOut' }, '<')
          .to(trails[i].el, { strokeDashoffset: 0, duration: l.dur, ease: 'power1.inOut' }, '<')
          .fromTo(`.c-${l.to}`, { scale: 1 }, { scale: 2.2, yoyo: true, repeat: 1, duration: 0.3, transformOrigin: '50% 50%' }, '>-0.05')
          .to({}, { duration: 0.3 }, '>');
      });
      tl.to('.f-plane', { opacity: 0, duration: 0.4 })
        .to(trails.map((t) => t.el), { opacity: 0, duration: 0.8 }, '<+0.3')
        .add(() => trails.forEach((t) => gsap.set(t.el, { strokeDashoffset: t.len })))
        .set(trails.map((t) => t.el), { opacity: 1 });
    }, root);
    return () => ctx.revert();
  }, []);

  const first = LEGS[0];
  return (
    <div className={`flight worldmap ${compact ? 'compact' : ''}`} ref={root}>
      <div className="map-hud">
        <span className="map-hud-text">{CITIES[first.from].name} → {CITIES[first.to].name} · {first.hud}</span>
        <b className="map-hud-km">≈ {first.dist.toLocaleString()} km</b>
      </div>
      <svg viewBox={`0 0 ${MAP.W} ${MAP.H}`} role="img" aria-label="World map: Hyderabad to Taiwan and back, then to Maryland">
        <defs>
          <linearGradient id="gv" x1="0" x2="1"><stop offset="0" stopColor="#8b5cf6" stopOpacity="0.3" /><stop offset="1" stopColor="#b79bff" /></linearGradient>
          <linearGradient id="gl" x1="1" x2="0"><stop offset="0" stopColor="#c8ff5a" stopOpacity="0.2" /><stop offset="1" stopColor="#c8ff5a" /></linearGradient>
        </defs>
        <path className="map-dots" d={DOTS} />
        {LEGS.map((l) => <path key={l.key} className={`f-route r-${l.key}`} d={l.d} />)}
        {LEGS.map((l) => (
          <path key={'t' + l.key} className={`f-trail t-${l.key}`} d={l.d}
            stroke={l.key === 'c' ? 'url(#gl)' : l.key === 'a' ? 'url(#gv)' : 'rgba(183,155,255,0.5)'} />
        ))}
        {Object.entries(CITIES).map(([k, c], i) => (
          <g key={k} className={`f-city ${k === 'twn' ? 'violet' : ''}`}>
            <circle className={`c-${k}`} cx={c.xy[0]} cy={c.xy[1]} r={compact ? 11 : 6} />
            <circle className="f-ping" style={{ animationDelay: `${i * 0.8}s` }} cx={c.xy[0]} cy={c.xy[1]} r={compact ? 11 : 6} />
            <text
              x={c.xy[0] + (compact ? (k === 'twn' ? 80 : k === 'hyd' ? 20 : 0) : k === 'twn' ? 14 : 0)}
              y={c.xy[1] + (k === 'mdy' ? (compact ? -26 : -16) : (compact ? (k === 'twn' ? 52 : 50) : 30))}
              textAnchor={compact && k !== 'mdy' ? 'end' : 'middle'} className="f-label">{c.name.toUpperCase()}</text>
          </g>
        ))}
        <g className="f-plane" opacity="0"><path transform={`scale(${compact ? 2.6 : 1.35})`} d="M-13 0 L-5 -3.5 L-3 -13 L1 -13 L2 -3.5 L13 -1.5 L13 1.5 L2 3.5 L1 13 L-3 13 L-5 3.5 Z" /></g>
      </svg>
    </div>
  );
}
