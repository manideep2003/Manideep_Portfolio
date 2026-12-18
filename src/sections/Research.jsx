import React from 'react';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import Split from '../components/Split';
import Ghost from '../components/Ghost';
import { useReveal } from '../hooks/useReveal';

const researchData = [
  {
    title: 'Two Layered Deep LSTM Network based Gold Rate Divination',
    venue: 'ICAN',
    year: '2022',
    link: 'https://ieeexplore.ieee.org/abstract/document/10007212',
    description: 'Published in IEEE Xplore. A deep learning model that predicts gold rates using LSTM networks.',
  },
  {
    title: 'MIG-Assisted Kernel-enabled Robot (MAKER) Arm for Seamless Automobile Maintenance and Service',
    venue: 'IJRAT',
    year: '2023',
    link: 'https://www.researchgate.net/publication/376565862_MIG-Assisted_Kernel-enabled_Robot_MAKER_Arm',
    description: 'A robotic arm for automated maintenance tasks using reinforcement learning.',
  },
];

export default function Research() {
  const ref = useReveal();
  return (
    <section id="research" className="section research" ref={ref}>
      <Ghost text="RESEARCH" reverse />
      <div className="container">
        <div className="eyebrow" data-r><span>05</span> Research &amp; Publications</div>
        <Split className="section-h" text="Published *research*." />
        <div className="research-list">
          {researchData.map((r, i) => (
            <a key={r.title} href={r.link} target="_blank" rel="noopener noreferrer" className="r-row" data-r data-delay={i * 0.1}>
              <span className="r-n">0{i + 1}</span>
              <div className="r-body">
                <h3>{r.title}</h3>
                <p>{r.description}</p>
              </div>
              <span className="r-venue">{r.venue} · {r.year}</span>
              <span className="r-arrow"><FaArrowUpRightFromSquare /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
