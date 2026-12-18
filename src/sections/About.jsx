import React, { useLayoutEffect, useRef } from 'react';
import { FaGraduationCap, FaPlane } from 'react-icons/fa';
import profileImg from '../assets/profile.jpg';
import Split from '../components/Split';
import CountUp from '../components/CountUp';
import Ghost from '../components/Ghost';
import { useReveal } from '../hooks/useReveal';
import { gsap, prefersReducedMotion } from '../lib/gsap';

const education = [
  { school: 'University of Maryland, Baltimore County', deg: 'M.S. Computer Science', meta: 'Starts Spring 2027 · Exp. Dec 2028' },
  { school: 'Vel Tech R&D Institute, Chennai', deg: 'B.Tech Computer Science', meta: '2020 – 2024 · CGPA 9.3' },
  { school: 'Sri Chaitanya Junior College, Hyderabad', deg: 'Intermediate', meta: '2018 – 2020 · 8.8' },
];

export default function About() {
  const ref = useReveal();

  // Portrait rises into frame and un-masks as the section scrolls in.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const trigger = { trigger: '.b-photo', start: 'top 100%', end: 'top 30%', scrub: 0.8 };
      gsap.fromTo('.photo-frame', { clipPath: 'inset(38% 10% 0% 10% round 22px)', y: 90 },
        { clipPath: 'inset(0% 0% 0% 0% round 18px)', y: 0, ease: 'none', scrollTrigger: trigger });
      gsap.fromTo('.photo-frame img', { scale: 1.45, yPercent: -2 },
        { scale: 1.08, ease: 'none', scrollTrigger: trigger });
      gsap.fromTo('.photo-frame img', { yPercent: -7 },
        { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.b-photo', start: 'top bottom', end: 'bottom top', scrub: true } });
    }, ref);
    return () => ctx.revert();
  }, [ref]);

  return (
    <section id="about" className="section about" ref={ref}>
      <Ghost text="ABOUT" />
      <div className="container">
        <div className="eyebrow" data-r><span>01</span> About</div>
        <Split
          className="statement"
          text="I build *AI products* that listen, understand and *respond* — from voice commands for banks to models that hear through noise."
        />

        <div className="bento">
          <div className="card b-photo" data-r>
            <div className="photo-frame">
              <img src={profileImg} alt="Manideep Reddy Sripathi" />
            </div>
            <span className="tag">Manideep Reddy Sripathi</span>
          </div>

          <div className="card b-text" data-r data-delay="0.1">
            <p>
              I'm a software developer building AI products for <b>BFSI</b> clients — including the Voice-to-Command
              (VTC v4) platform — with hands-on work in speech (TTS/STT), NLP and machine learning. Today I'm
              Developer &amp; Acting Team Supervisor at <b>Silver Suits AI</b> in Bengaluru.
            </p>
            <p>
              Before that: AI evaluation at RWS Group, AI training at Outlier, grading at Chegg and a research
              internship at National Ilan University, Taiwan. Former GDSC Lead, hackathon winner and published
              researcher.
            </p>
          </div>

          <div className="card b-stats" data-r data-delay="0.15">
            <div><b><CountUp to={5} /></b><span>Professional roles</span></div>
            <div><b><CountUp to={10} /></b><span>Projects</span></div>
            <div><b><CountUp to={2} /></b><span>Publications</span></div>
            <div><b><CountUp to={9.3} decimals={1} /></b><span>B.Tech CGPA</span></div>
          </div>

          <div className="card b-edu" data-r data-delay="0.1">
            <h3><FaGraduationCap /> Education</h3>
            <ul>
              {education.map((e) => (
                <li key={e.school}>
                  <strong>{e.deg}</strong>
                  <span>{e.school}</span>
                  <em>{e.meta}</em>
                </li>
              ))}
            </ul>
          </div>

          <div className="card b-loc" data-r data-delay="0.2">
            <h3 className="loc-h"><FaPlane /> Journey</h3>
            <ul className="route v">
              <li><i className="dot" /><b>Hyderabad</b><span>Home base</span></li>
              <li><i className="dot violet" /><b>Taiwan</b><span>Research Intern · 2023–24</span></li>
              <li><i className="dot" /><b>Maryland</b><span>M.S. at UMBC · Dec 2026</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
