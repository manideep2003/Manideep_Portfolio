import React from 'react';
import Split from '../components/Split';
import Ghost from '../components/Ghost';
import { useReveal } from '../hooks/useReveal';

const items = [
  { role: 'Developer & Acting Team Supervisor', org: 'Silver Suits AI Pvt. Ltd.', year: '2026', color: '#c8ff5a' },
  { role: 'Lead & Design Lead', org: 'Google Developer Student Club (GDSC), Vel Tech', year: '2022 – 2023', color: '#ff7849' },
  { role: 'Lead Organizer', org: 'Tantraz 2022 (Coding Event)', year: '2022', color: '#4cc9f0' },
  { role: 'Core Team', org: 'SANDHAI 2022 (Social Impact Event)', year: '2022', color: '#ffd23f' },
];

export default function Leadership() {
  const ref = useReveal();
  return (
    <section id="leadership" className="section leadership" ref={ref}>
      <Ghost text="LEAD" reverse />
      <div className="container">
        <div className="eyebrow" data-r><span>07</span> Leadership</div>
        <Split className="section-h" text="Leading *people*, not just code." />
        <div className="lead-list">
          {items.map((x, i) => (
            <div className="lead-row" key={x.role + x.org} style={{ '--c': x.color }} data-r data-delay={i * 0.05}>
              <span className="lead-year">{x.year}</span>
              <h3>{x.role}</h3>
              <p>{x.org}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
