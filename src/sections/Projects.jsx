import React, { useRef, useState } from 'react';
import { FaGithub, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import Split from '../components/Split';
import Ghost from '../components/Ghost';
import { useReveal } from '../hooks/useReveal';

const projectsData = [
  {
    title: 'Voice-to-Command (VTC v4) Platform',
    description: 'Application features, API integrations, testing and workflow automation for a voice-driven command platform used by BFSI clients.',
    tech: ['REST APIs', 'Speech AI'],
    category: 'AI/ML',
  },
  {
    title: 'Indian-Language PII Detection & Masking for Banking',
    description: 'PII detection and masking across Indian languages for chats, SMS, call transcripts, KYC and statements. Benchmarking MuRIL and IndicBERTv2 before fine-tuning on Indic, permissively licensed and synthetic data.',
    tech: ['Python', 'NLP', 'Transformers'],
    category: 'AI/ML',
  },
  {
    title: 'Text-to-Speech & Speech-to-Text Systems',
    description: 'TTS and STT projects, including speech for phone-call audio and target-speaker extraction.',
    tech: ['Python', 'Speech AI'],
    category: 'AI/ML',
  },
  {
    title: 'Target-Speaker Extraction for Phone-Call Speech',
    description: 'Implementation plan for isolating a target speaker in noisy phone-call audio, evaluating the WeSep toolkit as a base.',
    tech: ['Python', 'PyTorch', 'WeSep'],
    category: 'AI/ML',
  },
  {
    title: 'Managoodu — Client Website',
    description: 'Responsive, production-ready website built and deployed to improve the client’s digital presence.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    link: 'https://managoodu.com/',
    category: 'Client Work',
  },
  {
    title: 'Heart Disease Prediction — Hybrid Quantum-Classical ML',
    description: 'Predictive model combining quantum-inspired and classical machine learning, with preprocessing and feature engineering.',
    tech: ['Python', 'Machine Learning', 'Quantum-Classical'],
    category: 'Research',
  },
  {
    title: 'Multi-Disease Identification Application',
    description: 'Web app predicting heart disease, Parkinson’s disease and diabetes, with an interactive interface for real-time assessment.',
    tech: ['Python', 'Neural Networks', 'Logistic Regression'],
    category: 'AI/ML',
  },
  {
    title: 'File Validation System for Efficient Storage Systems',
    description: 'Validates and processes Excel files with configurable rule-based workflows, REST APIs and a database-driven rule store.',
    tech: ['AngularJS', 'Spring Boot', 'Java', 'MySQL'],
    github: 'https://github.com/manideep2003/Angular-based-File-analyzer',
    category: 'Web Dev',
  },
  {
    title: 'AI Chatbot for FAQs',
    description: 'Automated FAQ chatbot improving customer support.',
    tech: ['Python', 'ML', 'TensorFlow'],
    category: 'AI/ML',
  },
  {
    title: 'MAKER Arm — Industrial Automation',
    description: 'Robotic arm for rapid and precise material movement.',
    tech: ['Arduino', 'Servo', 'Reinforcement Learning'],
    category: 'Research',
  },
];

const categories = ['All', 'AI/ML', 'Web Dev', 'Research', 'Client Work'];
const hue = { 'AI/ML': '#c8ff5a', 'Web Dev': '#4cc9f0', Research: '#8b5cf6', 'Client Work': '#ff7849' };

function Card({ p, i }) {
  const ref = useRef(null);

  const move = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.setProperty('--rx', `${((y / r.height) - 0.5) * -8}deg`);
    el.style.setProperty('--ry', `${((x / r.width) - 0.5) * 8}deg`);
  };
  const leave = () => {
    ref.current.style.setProperty('--rx', '0deg');
    ref.current.style.setProperty('--ry', '0deg');
  };

  return (
    <article
      className="project-card"
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ '--c': hue[p.category], '--d': `${i * 60}ms` }}
    >
      <div className="pc-top">
        <span className="pc-num">{String(i + 1).padStart(2, '0')}</span>
        <span className="pc-cat">{p.category}</span>
        <span className="pc-links">
          {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>}
          {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" aria-label="Live site"><FaArrowUpRightFromSquare /></a>}
        </span>
      </div>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const ref = useReveal();
  const list = filter === 'All' ? projectsData : projectsData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section projects" ref={ref}>
      <Ghost text="PROJECTS" />
      <div className="container">
        <div className="eyebrow" data-r><span>03</span> Projects</div>
        <Split className="section-h" text="Selected *work* & experiments." />

        <div className="filters" data-r>
          {categories.map((c) => (
            <button key={c} className={filter === c ? 'on' : ''} onClick={() => setFilter(c)}>
              {c} <sup>{c === 'All' ? projectsData.length : projectsData.filter((p) => p.category === c).length}</sup>
            </button>
          ))}
        </div>

        <div className="project-grid" key={filter}>
          {list.map((p, i) => <Card key={p.title} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}
