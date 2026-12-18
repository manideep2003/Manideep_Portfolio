import React from 'react';
import { FaCode, FaTools, FaDatabase, FaBrain, FaRobot, FaProjectDiagram, FaCertificate } from 'react-icons/fa';
import Split from '../components/Split';
import Marquee from '../components/Marquee';
import { useReveal } from '../hooks/useReveal';

const skillsData = [
  { category: 'Programming', icon: <FaCode />, color: '#4cc9f0', skills: ['Python', 'Java', 'C', 'JavaScript', 'SQL', 'HTML/CSS'] },
  { category: 'Frameworks/Tech', icon: <FaDatabase />, color: '#c8ff5a', skills: ['React.js', 'AngularJS', 'TensorFlow', 'REST APIs', 'IoT'] },
  { category: 'AI & Data', icon: <FaBrain />, color: '#8b5cf6', skills: ['Machine Learning', 'NLP', 'Speech AI (TTS, STT)', 'Predictive Modelling', 'LLM Evaluation & Annotation'] },
  { category: 'Developer Tools', icon: <FaTools />, color: '#ff7849', skills: ['VS Code', 'PyCharm', 'Git', 'GitHub', 'AWS', 'Anaconda', 'Postman', 'Eclipse', 'Android Studio'] },
  { category: 'AI-Assisted Development', icon: <FaRobot />, color: '#ff4d8d', skills: ['Cursor AI', 'Claude', 'ChatGPT', 'Antigravity'] },
  { category: 'Concepts', icon: <FaProjectDiagram />, color: '#ffd23f', skills: ['Data Structures & Algorithms', 'Agile', 'Waterfall Model', 'Mathematics Problem Solving'] },
  { category: 'Certifications', icon: <FaCertificate />, color: '#2ee6a6', skills: ['IBM AI Engineering (Coursera)', 'IBM Machine Learning (Coursera)', 'Intro to Networks (Cisco)'] },
];

const rowA = ['Python', 'React.js', 'NLP', 'Speech AI', 'TensorFlow', 'Java', 'REST APIs', 'Transformers'];
const rowB = ['Machine Learning', 'TTS · STT', 'AngularJS', 'SQL', 'AWS', 'PyTorch', 'LLM Evaluation', 'IoT'];

export default function Skills() {
  const ref = useReveal();
  return (
    <section id="skills" className="section skills" ref={ref}>
      <div className="container">
        <div className="eyebrow" data-r><span>04</span> Skills</div>
        <Split className="section-h" text="The *toolkit* behind the work." />
      </div>

      <div className="marquees" data-r>
        <Marquee items={rowA} outline speed={45} />
        <Marquee items={rowB} reverse speed={55} />
      </div>

      <div className="container">
        <div className="skill-grid">
          {skillsData.map((c, i) => (
            <div className="skill-card" key={c.category} style={{ '--c': c.color }} data-r data-delay={(i % 3) * 0.08}>
              <div className="sk-icon">{c.icon}</div>
              <h3>{c.category}</h3>
              <div className="sk-tags">
                {c.skills.map((s) => <span key={s}>{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
