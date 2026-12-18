import React, { useEffect, useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { scrollToTarget, getLenis } from '../lib/smooth';
import Magnetic from './Magnetic';

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Nav({ visible }) {
  const [active, setActive] = useState('#hero');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const secs = document.querySelectorAll('main section[id]');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const l = getLenis();
    if (!l) return;
    open ? l.stop() : l.start();
  }, [open]);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToTarget(href), open ? 350 : 0);
  };

  return (
    <header className={`nav ${visible ? 'in' : ''} ${open ? 'open' : ''}`}>
      <a href="#hero" className="nav-logo" onClick={(e) => go(e, '#hero')} aria-label="Home">
        <img src="/logo.svg" alt="Manideep logo" />
        <span>Manideep<b>.</b></span>
      </a>

      <nav className="nav-pill" aria-label="Primary">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={active === l.href ? 'active' : ''}
            onClick={(e) => go(e, l.href)}
          >
            {l.label}
          </a>
        ))}
      </nav>

      <Magnetic strength={0.25} className="nav-cta-wrap">
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="nav-cta">
          Resume <FaArrowRight />
        </a>
      </Magnetic>

      <button className="nav-burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
        <i /><i />
      </button>

      <div className="nav-overlay">
        {links.map((l, i) => (
          <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} style={{ '--i': i }}>
            <small>0{i + 1}</small>{l.label}
          </a>
        ))}
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" style={{ '--i': links.length }} className="ov-resume">
          Resume <FaArrowRight />
        </a>
      </div>
    </header>
  );
}
