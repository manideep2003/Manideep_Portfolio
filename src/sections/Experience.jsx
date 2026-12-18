import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import Split from '../components/Split';

const experienceData = [
  {
    role: 'Developer & Acting Team Supervisor',
    company: 'Silver Suits AI Pvt. Ltd.',
    place: 'Bengaluru',
    period: 'Jun 2026 — Present',
    points: [
      'Build AI-enabled software for BFSI (banking, financial services and insurance) clients.',
      'Contribute to the Voice-to-Command (VTC v4) platform: application development, API integration, testing and workflow automation.',
      'Supervise the team day to day, running client calls and team meetings.',
    ],
    color: '#c8ff5a',
  },
  {
    role: 'AI Data Service Provider (AI Evaluation & Language Quality)',
    company: 'RWS Group',
    place: 'Remote',
    period: 'Jul 2025 — Mar 2026',
    points: [
      'Evaluated AI-generated outputs using structured annotation frameworks.',
      'Improved dataset quality through language assessment and performance feedback.',
    ],
    color: '#ffd23f',
  },
  {
    role: 'AI Trainer',
    company: 'Outlier.ai',
    place: 'Remote',
    period: 'Dec 2024 — Feb 2025',
    points: [
      'Reviewed AI responses for reasoning, factual accuracy and prompt quality.',
      'Performed structured annotation supporting LLM training workflows.',
    ],
    color: '#4cc9f0',
  },
  {
    role: 'Grader',
    company: 'Chegg',
    place: 'Remote',
    period: '2024',
    points: ['Graded student submissions for correctness and quality.'],
    color: '#ff7849',
  },
  {
    role: 'Research Intern',
    company: 'National Ilan University (TEEP)',
    place: 'Taiwan',
    period: 'Sep 2023 — Jan 2024',
    points: [
      'Researched smart energy systems and predictive modelling in blockchain, IoT and edge AI.',
      'Collaborated with international researchers on government-funded projects.',
    ],
    color: '#8b5cf6',
  },
];

export default function Experience() {
  const pin = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      const dist = () => Math.max(0, track.current.scrollWidth - window.innerWidth);
      const st = {
        trigger: pin.current,
        start: 'top top',
        end: () => '+=' + dist(),
        scrub: true, // Lenis already smooths the scroll; extra scrub easing double-smooths and feels laggy
        pin: true,
        invalidateOnRefresh: true,
      };
      gsap.to(track.current, { x: () => -dist(), ease: 'none', force3D: true, scrollTrigger: st });
      gsap.to(bar.current, { scaleX: 1, ease: 'none', scrollTrigger: { ...st, pin: false } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="experience" className="experience" ref={pin}>
      <div className="exp-head container">
        <div className="eyebrow"><span>02</span> Experience</div>
        <Split className="section-h" text="Where I've *worked* &amp; learned." />
        <div className="exp-progress"><div ref={bar} /></div>
      </div>

      <div className="exp-track" ref={track}>
        {experienceData.map((x, i) => (
          <article className="exp-card" key={i} style={{ '--c': x.color }}>
            <div className="exp-num">0{i + 1}</div>
            <div className="exp-period">{x.period}</div>
            <h3>{x.role}</h3>
            <div className="exp-company">
              <b>{x.company}</b> <span>· {x.place}</span>
            </div>
            <ul>
              {x.points.map((p, j) => <li key={j}>{p}</li>)}
            </ul>
            <i className="exp-glow" />
          </article>
        ))}
      </div>
    </section>
  );
}
