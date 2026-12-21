/* Everything search engines and link previews need to know about each page.
   Used at build time (prerender) and at runtime (client-side navigation). */

import { POSTS, postPath } from '../blog/meta.js';

export const SITE_URL = 'https://www.krishpatel.website';
export const SITE_NAME = 'Krish Patel';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const PERSON_ID = `${SITE_URL}/#person`;

export const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Krish Patel',
  alternateName: 'Krish Patel Full Stack Developer',
  url: SITE_URL,
  image: OG_IMAGE,
  jobTitle: 'Full Stack Developer',
  description:
    'Full Stack Developer from Ahmedabad, India building React, Next.js and Node.js systems for government and enterprise clients.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ahmedabad',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
  worksFor: { '@type': 'Organization', name: 'AMNEX Infotechnologies' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Shri Chimanbhai Patel Institute (SVGU)' },
    { '@type': 'CollegeOrUniversity', name: 'J G College of Computer Application' },
  ],
  knowsAbout: [
    'React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma',
    'AWS', 'REST APIs', 'Agentic AI', 'WebGL', 'Government system integrations',
  ],
  sameAs: ['https://github.com/KrishPatel511', 'https://www.linkedin.com/in/krishpatel511'],
};

const WEBSITE = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: 'Krish Patel',
  alternateName: ['Krish Patel Portfolio', 'Krish Patel Website', 'krishpatel.website'],
  inLanguage: 'en-IN',
  publisher: { '@id': PERSON_ID },
};

const crumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: SITE_URL + (path === '/' ? '' : path),
  })),
});

const work = (name, path, description) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name,
  url: SITE_URL + path,
  description,
  inLanguage: 'en',
  author: { '@id': PERSON_ID },
});

export const ROUTES = {
  '/': {
    title: 'Krish Patel | Full Stack Developer Portfolio, Ahmedabad',
    description:
      'Portfolio website of Krish Patel, a Full Stack Developer in Ahmedabad, India. React, Next.js and Node.js projects for government and enterprise clients.',
    priority: 1,
    schema: [PERSON, WEBSITE],
  },
  '/projects': {
    title: 'Projects | Krish Patel, Full Stack Developer',
    description:
      'Projects by Krish Patel: GMDC mining dispatch, Cviance recruitment platform, RepoSentry AI agent, Auralyx clinic site and EMBERLEAF game.',
    priority: 0.9,
    schema: [crumbs([['Home', '/'], ['Projects', '/projects']])],
  },
  '/projects/gmdc': {
    title: 'GMDC Mining Dispatch Case Study | Krish Patel',
    description:
      'How Krish Patel built a 9-checkpoint government truck dispatch platform for GMDC Mining with RFID, weighbridge and camera integration, as the sole developer.',
    priority: 0.8,
    schema: [
      work('GMDC Mining Dispatch', '/projects/gmdc', 'A government vehicle checkpoint automation platform with RFID, weighbridges and national API integrations.'),
      crumbs([['Home', '/'], ['Projects', '/projects'], ['GMDC Mining Dispatch', '/projects/gmdc']]),
    ],
  },
  '/projects/cviance': {
    title: 'Cviance Recruitment Platform Case Study | Krish Patel',
    description:
      'Case study of Cviance, a recruitment platform with five user roles and job application automation. Krish Patel built its Team Leader role.',
    priority: 0.8,
    schema: [
      work('Cviance Recruitment Platform', '/projects/cviance', 'A five-role recruitment operations platform built with NestJS, Next.js, PostgreSQL and a Python automation service, including a Team Leader role with server-enforced scope.'),
      crumbs([['Home', '/'], ['Projects', '/projects'], ['Cviance', '/projects/cviance']]),
    ],
  },
  '/projects/reposentry': {
    title: 'RepoSentry AI Coding Agent Case Study | Krish Patel',
    description:
      'RepoSentry is a full-stack AI agent that reads GitHub repositories, reviews code and opens pull requests. Built with React, Node.js and Gemini.',
    priority: 0.8,
    schema: [
      work('RepoSentry AI Coding Agent', '/projects/reposentry', 'A full-stack AI agent that explores GitHub repositories, fixes bugs and opens pull requests.'),
      crumbs([['Home', '/'], ['Projects', '/projects'], ['RepoSentry', '/projects/reposentry']]),
    ],
  },
  '/projects/auralyx': {
    title: 'Auralyx Clinic Website Case Study | Krish Patel',
    description:
      'Auralyx is a luxury clinic website built with Next.js 16 and TypeScript: 22 routes, a shop, a before-and-after slider, a blog and structured data.',
    priority: 0.8,
    schema: [
      work('Auralyx Clinic Website', '/projects/auralyx', 'A 22-route Next.js clinic website with a shop, a before-and-after slider, a blog, validated forms and structured data.'),
      crumbs([['Home', '/'], ['Projects', '/projects'], ['Auralyx', '/projects/auralyx']]),
    ],
  },
  '/projects/emberleaf': {
    title: 'EMBERLEAF Browser Platformer Game Case Study | Krish Patel',
    description:
      'EMBERLEAF is a fan-style 8-bit platformer built with React, TypeScript and Phaser: 10 heroes, 4 worlds and 16 stages that play on desktop, tablet and phone.',
    priority: 0.8,
    schema: [
      work('EMBERLEAF Platformer Game', '/projects/emberleaf', 'A browser 8-bit platformer with 10 heroes, 4 worlds and 16 stages, built with React, TypeScript and Phaser.'),
      crumbs([['Home', '/'], ['Projects', '/projects'], ['EMBERLEAF', '/projects/emberleaf']]),
    ],
  },
  '/projects/portfolio': {
    title: 'This Portfolio: Case Study | Krish Patel',
    description:
      'A hand-built React portfolio with a WebGL fluid cursor, a generative rainbow, a real visitor map, synthesized sound and a smooth animated light and dark theme.',
    priority: 0.7,
    schema: [
      work('Krish Patel Portfolio', '/projects/portfolio', 'An interactive developer portfolio built with React, WebGL, GSAP and Web Audio.'),
      crumbs([['Home', '/'], ['Projects', '/projects'], ['Portfolio', '/projects/portfolio']]),
    ],
  },
  '/experience': {
    title: 'Experience and Education | Krish Patel',
    description:
      'Work experience of Krish Patel at AMNEX Infotechnologies, BeyonData Solutions and Sufalam Technology, plus MCA, BCA and Oracle Cloud certification.',
    priority: 0.7,
    schema: [crumbs([['Home', '/'], ['Experience', '/experience']])],
  },
  '/skills': {
    title: 'Skills and Services | Krish Patel',
    description:
      'Tech stack and services of Krish Patel: React, Next.js, Node.js, PostgreSQL, government API integrations, hardware automation and AI agents.',
    priority: 0.7,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Full stack development services',
        serviceType: 'Software development',
        provider: { '@id': PERSON_ID },
        url: SITE_URL + '/skills',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Services by Krish Patel',
          itemListElement: [
            'Full-stack web applications',
            'Website development',
            'Government and API integrations',
            'Hardware and automation systems',
            'AI agents and workflow automation',
            'Deployment and support',
          ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
        },
      },
      crumbs([['Home', '/'], ['Skills and Services', '/skills']]),
    ],
  },
  '/contact': {
    title: 'Contact and Resume | Krish Patel',
    description:
      'Get in touch with Krish Patel, Full Stack Developer in Ahmedabad, India. Email, LinkedIn, GitHub and a downloadable PDF resume.',
    priority: 0.6,
    schema: [crumbs([['Home', '/'], ['Contact', '/contact']])],
  },
};

const blogRoutes = Object.fromEntries(
  POSTS.map((post) => [
    postPath(post.slug),
    {
      title: `${post.title} | Krish Patel`,
      description: post.description,
      priority: 0.7,
      type: 'article',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          image: OG_IMAGE,
          keywords: post.tags.join(', '),
          inLanguage: 'en',
          mainEntityOfPage: SITE_URL + postPath(post.slug),
          author: { '@id': PERSON_ID },
          publisher: { '@id': PERSON_ID },
        },
        crumbs([['Home', '/'], ['Blog', '/blog'], [post.title, postPath(post.slug)]]),
      ],
    },
  ])
);

Object.assign(ROUTES, {
  '/blog': {
    title: 'Blog | Krish Patel, Full Stack Developer',
    description:
      'Write-ups by Krish Patel on building AI agents, government system integrations and fast React websites, with real numbers and lessons learned.',
    priority: 0.8,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Krish Patel Blog',
        url: SITE_URL + '/blog',
        author: { '@id': PERSON_ID },
        blogPost: POSTS.map((post) => ({ '@type': 'BlogPosting', headline: post.title, url: SITE_URL + postPath(post.slug), datePublished: post.date })),
      },
      crumbs([['Home', '/'], ['Blog', '/blog']]),
    ],
  },
  ...blogRoutes,
});

export const NOT_FOUND = {
  title: 'Page not found | Krish Patel',
  description: 'This page does not exist. Head back to the portfolio of Krish Patel.',
  noindex: true,
  schema: [],
};

export const getSeo = (path) => ROUTES[path] ?? NOT_FOUND;

export const canonicalFor = (path) => SITE_URL + (path === '/' ? '/' : path);
