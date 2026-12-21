import React from 'react';
import {
  FiArrowUpRight, FiCloud, FiCpu, FiDownload, FiGlobe, FiLayers, FiLink, FiZap,
} from 'react-icons/fi';
import { soundFx } from '../../utils/soundEffects';
import { RESUME_URL, RESUME_FILENAME } from '../../utils/pages';
import { StarButton } from '../StarBorder/StarButton';
import './ServicesSection.css';

/* The things I can build, and the project that shows each one. Everything here is something I have really done. */
const SERVICES = [
  {
    Icon: FiLayers,
    title: 'Full-stack web applications',
    text: 'React, Next.js, Node.js and PostgreSQL applications with sign-in, roles, dashboards and clean REST APIs, built so every person sees only what they should.',
    proof: { label: 'See Cviance', href: '/projects/cviance' },
  },
  {
    Icon: FiGlobe,
    title: 'Website development',
    text: 'Fast, responsive, search-friendly websites with clear content and smooth motion, built with React or Next.js and ready for Google from day one.',
    proof: { label: 'See Auralyx', href: '/projects/auralyx' },
  },
  {
    Icon: FiLink,
    title: 'Government and API integrations',
    text: 'Connect your software to national systems such as Parivahan, Saarthi, FASTag, GST e-Invoice and e-Way Bill, with real-time vehicle and compliance checks.',
    proof: { label: 'See GMDC Mining', href: '/projects/gmdc' },
  },
  {
    Icon: FiCpu,
    title: 'Hardware and automation systems',
    text: 'Link software with RFID readers, weighbridges, cameras and boom barriers, and replace paper registers with one reliable system that everyone can trust.',
    proof: { label: 'See GMDC Mining', href: '/projects/gmdc' },
  },
  {
    Icon: FiZap,
    title: 'AI agents and workflow automation',
    text: 'Agents that read, decide and act on real data, with Gemini function calling, safe tools and a human approving what matters.',
    proof: { label: 'See RepoSentry', href: '/projects/reposentry' },
  },
  {
    Icon: FiCloud,
    title: 'Deployment and support',
    text: 'Go-live on Vercel, AWS or Google Cloud with SSL, a release checklist, a backup first and a simple rollback if something goes wrong.',
    proof: { label: 'Read the case study', href: '/projects/cviance' },
  },
];

const STEPS = [
  ['Understand', 'I talk to the people who will use the system and, when it helps, visit the place to see the real flow before I write any code.'],
  ['Plan', 'We map the flow, the roles and the data, and agree on what is built first so the first release is useful on its own.'],
  ['Build and test', 'Small steps, each one tested with real data and real devices, so problems show up early instead of on launch day.'],
  ['Launch and support', 'A release checklist, a backup before every change, and a clear way back if something does not work.'],
];


/* "Ways I can help": the services, how I work, and a closing call to action. It lives at the bottom of the Skills page. */
export const ServicesSection = () => (
  <div className="sv" id="services">
    <section aria-labelledby="sv-help">
      <span className="sv-kicker">/ Services</span>
      <h2 id="sv-help" className="sv-title">Ways I <em>can help</em></h2>
      <p className="sv-lead">Web applications, websites and integrations for businesses and government teams, from the first conversation to go-live.</p>
      <ul className="sv-grid">
        {SERVICES.map(({ Icon, title, text, proof }, i) => (
          <li key={title} className="sv-card">
            <div className="sv-card-top">
              <span className="sv-icon"><Icon size={22} aria-hidden="true" /></span>
              <span className="sv-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
            <a className="sv-link" href={proof.href} onClick={() => soundFx.playPop()}>
              {proof.label} <FiArrowUpRight size={15} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>

    <section aria-labelledby="sv-how" className="sv-block">
      <h2 id="sv-how" className="sv-heading">How I work</h2>
      <ol className="sv-steps">
        {STEPS.map(([title, text], i) => (
          <li key={title}>
            <span className="sv-step-n">{i + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>

    <section className="sv-cta" aria-labelledby="sv-cta-title">
      <h2 id="sv-cta-title">Hiring, or have a project in mind?</h2>
      <p>Tell me what you are trying to build. I usually reply within a day or two.</p>
      <div className="pg-actions">
        <StarButton as="a" primary href="/contact" onClick={() => soundFx.playPop()}>
          Let&apos;s talk <FiArrowUpRight size={16} aria-hidden="true" />
        </StarButton>
        <StarButton as="a" href="/projects" onClick={() => soundFx.playPop()}>View my work</StarButton>
        <StarButton as="a" href={RESUME_URL} download={RESUME_FILENAME} onClick={() => soundFx.playPop()}>
          <FiDownload size={16} aria-hidden="true" /> Resume
        </StarButton>
      </div>
    </section>
  </div>
);
