import React, { useEffect, useRef, useState } from 'react';
import { FaArrowDown, FaArrowRight } from 'react-icons/fa';
import HeroScene from '../components/HeroScene';
import Split from '../components/Split';
import Magnetic from '../components/Magnetic';
import WorldRoute from '../components/WorldRoute';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { scrollToTarget } from '../lib/smooth';

const roles = ['Software Developer', 'Speech & NLP Engineer', 'Acting Team Supervisor', 'Full-Stack Builder'];

function Clock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const tick = () =>
      setT(new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span>{t} IST</span>;
}

export default function Hero({ ready }) {
  const root = useRef(null);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-fade', { y: 30, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.5 });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.hero-scene', {
        opacity: 0.0,
        scale: 1.15,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-title', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="hero" ref={root}>
      <HeroScene />
      <div className="hero-vignette" />

      <div className="container hero-inner">
        <div className="hero-top hero-fade">
          <span className="pill"><i className="pulse" /> Open to opportunities</span>
          <span className="hero-meta">UMBC M.S. Computer Science — Spring 2027</span>
          <span className="hero-clock">Hyderabad · <Clock /></span>
        </div>

        <h1 className="hero-title" aria-label="Manideep Reddy Sripathi">
          <Split as="span" className="hero-line" text="Manideep" ready={ready} />
          <Split as="span" className="hero-line" text="Reddy *Sripathi*" ready={ready} delay={0.15} />
        </h1>

        <div className="hero-roles hero-fade" aria-label="Roles">
          <span className="hero-roles-label">I am a</span>
          <div className="hero-roles-window">
            <div className="hero-roles-list">
              {[...roles, roles[0]].map((r, i) => <span key={i}>{r}</span>)}
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-left">
            <p className="hero-blurb hero-fade">
              I build AI-enabled software for banks &amp; insurers — voice-to-command platforms, speech (TTS/STT),
              NLP and the full-stack that ships them. Heading to Maryland, USA.
            </p>
            <div className="hero-actions hero-fade">
              <Magnetic>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                  Download Resume <FaArrowRight />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#projects"
                  className="btn btn-ghost"
                  onClick={(e) => { e.preventDefault(); scrollToTarget('#projects'); }}
                >
                  View Projects
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="hero-right hero-fade">
            <div className="hero-map">
              <div className="hero-map-title"><i className="pulse" /> Journey · live route</div>
              <WorldRoute compact />
            </div>
            <span className="scroll-cue">Scroll <FaArrowDown /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
