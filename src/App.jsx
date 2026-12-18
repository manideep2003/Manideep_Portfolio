import React, { useCallback, useEffect, useRef, useState } from 'react';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import Backdrop from './components/Backdrop';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Research from './sections/Research';
import Achievements from './sections/Achievements';
import Leadership from './sections/Leadership';
import Contact from './sections/Contact';
import { gsap, ScrollTrigger } from './lib/gsap';
import { initSmooth, getLenis } from './lib/smooth';

export default function App() {
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);
  const bar = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const destroy = initSmooth();
    getLenis()?.stop();

    const tween = gsap.to(bar.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.2 },
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener('load', refresh);
      tween.scrollTrigger?.kill();
      tween.kill();
      destroy();
    };
  }, []);

  const onReveal = useCallback(() => setReady(true), []);
  const onDone = useCallback(() => {
    setDone(true);
    getLenis()?.start();
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="App">
      {!done && <Preloader onReveal={onReveal} onDone={onDone} />}
      <Cursor />
      <div className="progress" ref={bar} />
      <div className="ambient" aria-hidden="true"><i /><i /><i /></div>
      <Backdrop />
      <Nav visible={ready} />
      <main>
        <Hero ready={ready} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Research />
        <Achievements />
        <Leadership />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
