import React from 'react';
import './TechMarquee.css';

/* A slow, endless row of the technologies I use. The list is drawn twice and the track slides by exactly one
   copy, so the loop never jumps. It pauses on hover, and with "reduce motion" it becomes a plain scrollable row. */
const Card = ({ name, Icon, color }) => (
  <li className="tm-card">
    <span className="tm-icon" style={{ color }}><Icon size={38} aria-hidden="true" /></span>
    <span className="tm-name">{name}</span>
  </li>
);

export const TechMarquee = ({ items }) => (
  <section className="tm" aria-labelledby="tm-title" id="tech-stack">
    <header className="tm-head">
      <div>
        <span className="tm-kicker">/ Technologies I work with</span>
        <h2 id="tm-title" className="tm-title">Tech <em>Stack</em></h2>
      </div>
      <p className="tm-lead">Tools and technologies I use to build modern, scalable and high-performance applications.</p>
    </header>
    <div className="tm-viewport">
      <div className="tm-track" style={{ '--tm-seconds': `${Math.max(24, items.length * 2.2)}s` }}>
        <ul className="tm-set" aria-label="Technologies">
          {items.map((item) => <Card key={item.name} {...item} />)}
        </ul>
        <ul className="tm-set tm-set--copy" aria-hidden="true">
          {items.map((item) => <Card key={item.name} {...item} />)}
        </ul>
      </div>
    </div>
  </section>
);
