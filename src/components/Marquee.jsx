import React from 'react';

export default function Marquee({ items, reverse = false, outline = false, speed = 40 }) {
  const row = (key) => (
    <div className="marquee-row" key={key} aria-hidden={key === 'b'}>
      {items.map((t, i) => (
        <span className="marquee-item" key={i}>
          {t}
          <i className="marquee-dot" />
        </span>
      ))}
    </div>
  );
  return (
    <div
      className={`marquee ${reverse ? 'reverse' : ''} ${outline ? 'outline' : ''}`}
      style={{ '--speed': `${speed}s` }}
    >
      <div className="marquee-track">
        {row('a')}
        {row('b')}
      </div>
    </div>
  );
}
