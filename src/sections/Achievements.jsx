import React from 'react';
import { FaTrophy, FaMedal } from 'react-icons/fa';
import Split from '../components/Split';
import Ghost from '../components/Ghost';
import { useReveal } from '../hooks/useReveal';

const achievements = [
  { title: 'Top 5 Finalist — Hack The League', where: 'Arya College of Engineering', year: '2023', icon: <FaTrophy />, color: '#ffd23f' },
  { title: '3rd Prize — Hackathon’22', where: 'SNS College of Engineering', year: '2022', icon: <FaMedal />, color: '#ff9a5a' },
  { title: '2nd Prize — Ideathon’22', where: 'Vel Tech University', year: '2022', icon: <FaMedal />, color: '#cfd6e6' },
  { title: '3rd Prize — Codethon’22', where: 'Vel Tech University', year: '2022', icon: <FaMedal />, color: '#ff9a5a' },
  { title: 'Winner — Multiple University-Level Competitions', where: 'Technical competitions', year: '2021 – 2023', icon: <FaTrophy />, color: '#ffd23f' },
];

export default function Achievements() {
  const ref = useReveal();
  return (
    <section id="achievements" className="section achievements" ref={ref}>
      <Ghost text="WINS" />
      <div className="container">
        <div className="eyebrow" data-r><span>06</span> Achievements</div>
        <Split className="section-h" text="Podiums & *wins*." />
        <div className="ach-grid">
          {achievements.map((a, i) => (
            <div className="ach-card" key={a.title} style={{ '--c': a.color }} data-r data-delay={(i % 3) * 0.08}>
              <div className="ach-icon">{a.icon}</div>
              <h3>{a.title}</h3>
              <p>{a.where}</p>
              <span>{a.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
