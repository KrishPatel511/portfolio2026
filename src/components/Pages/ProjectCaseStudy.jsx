import React from 'react';
import { FiArrowLeft, FiCheck, FiExternalLink, FiGithub } from 'react-icons/fi';
import { soundFx } from '../../utils/soundEffects';
import { HeaderSplash } from '../SplashCursor/HeaderSplash';
import { PageTitle } from '../MaskedHeading/PageTitle';
import { StarButton } from '../StarBorder/StarButton';
import './Pages.css';

export const CASE_STUDIES = {
  reposentry: {
    title: 'RepoSentry',
    texture: 'violet',
    sub: 'A full-stack AI coding agent for GitHub. Sign in, ask about your code in plain English, and let the agent read, search, review and fix it, then open a pull request for you to approve.',
    facts: [
      ['Role', 'Solo full-stack developer'],
      ['Type', 'Product, built end to end'],
      ['Focus', 'Agentic AI · Developer tooling'],
      ['Stack', 'React · TypeScript · Node.js · PostgreSQL · Gemini API'],
    ],
    stats: [
      ['8', 'Agent tools'],
      ['4', 'Database models'],
      ['1', 'Branch and PR per repo'],
      ['0', 'Direct writes to main'],
    ],
    image: '/projects/reposentry.svg',
    imageAlt: 'RepoSentry chat interface showing an agent fixing a bug and opening a pull request',
    overview: 'RepoSentry turns a GitHub account into a conversation. After signing in with GitHub OAuth, a developer can ask questions like "show me the full structure of my repo", "review auth.ts for bugs" or "fix this and open a PR". Behind the chat, a Gemini-powered agent decides which GitHub tools to call, reads real code instead of guessing, and reports back. When asked to fix something, it commits the change to a dedicated branch and opens a pull request so a human always reviews before merging.',
    challenge: 'AI assistants usually answer from memory, which is risky for code. The goal was an agent that works on the real repository and can be trusted with write access. The hard problems were grounding answers in actual files, keeping the agent from damaging a repo, and keeping responses fast on large codebases while running on free-tier model quotas.',
    pipeline: [
      ['Sign in', "GitHub OAuth, then a signed JWT session. The agent uses that user's own GitHub token."],
      ['Ask', 'The user types a request in plain English, optionally with Think mode or voice input.'],
      ['Plan', 'Gemini picks the right tool through function calling instead of guessing.'],
      ['Act', 'The server runs the tool against the GitHub API and returns real data to the model.'],
      ['Answer', 'The reply is rendered as markdown with code blocks, trees and tables.'],
      ['Ship', 'For fixes: branch, commit, pull request. The user reviews and merges.'],
    ],
    toolsTitle: "The agent's toolbox",
    tools: [
      ['list_repos', 'Lists every repository the signed-in user can access.'],
      ['list_repo_files', 'Lists one folder level of a repository.'],
      ['get_full_repo_tree', 'Fetches the complete nested structure through the Git Trees API.'],
      ['read_file', "Reads a file's real content, with a size cap for speed."],
      ['search_code', 'Searches a repository with GitHub code search instead of opening files one by one.'],
      ['create_branch', 'Creates the single shared fix branch for a repository.'],
      ['update_file', 'Commits the corrected file to the fix branch with a clear message.'],
      ['create_pull_request', 'Opens the pull request, or reuses the open one, so the user can review.'],
    ],
    built: [
      'GitHub OAuth login with JWT sessions and multi-user support, so every user works with their own repositories and token',
      'A Gemini agent loop with function calling, bounded to a maximum number of tool rounds plus a forced final answer so it can never run away',
      'Persistent chat history in PostgreSQL through Prisma: multiple chats per user with new, pin, rename and delete',
      'Per-user usage tracking: requests, prompt tokens, completion tokens and the model used, shown against a daily cap in a Settings panel',
      'A custom dark React and TypeScript interface with markdown rendering, a repository sidebar, voice input, a Think toggle and a mobile layout where the sidebar collapses',
      'A layered Express backend split into routes, controllers, services and middleware, deployed with the frontend on Vercel and the API on Render',
    ],
    guardrailsTitle: 'Safety by design',
    guardrails: [
      'Never writes to the default branch. The check lives on the server, so even a prompt that asks the model to push to main is refused.',
      'One shared fix branch per repository, enforced in code. Fixing five bugs produces five commits on one pull request, not five branches.',
      'Pull requests are reused. If one is already open from the fix branch, new commits simply join it.',
      'Tool failures never crash a request. Errors such as a wrong path are returned to the model so it can recover and try again.',
      'The system prompt requires the model to analyze real code, cite lines, and say so honestly when the code looks fine.',
    ],
    challenges: [
      ['Runaway branches and pull requests', 'Left alone, the model invented a new branch name for every bug.', "The branch name is fixed on the server and the model's choice is ignored, with pull request reuse on top."],
      ['Slow answers on big repositories', 'A huge file or tree can turn one question into minutes of model input.', 'Files are capped at 30,000 characters, history is trimmed to recent messages, and the last file or tree is carried forward so it is not fetched twice.'],
      ['Mangled folder trees', 'Models retype indentation badly and burn output tokens doing it.', 'The server builds the ASCII tree itself. Plain tree requests skip the model and return it directly, saving two model calls.'],
      ['Free-tier quotas and overloads', 'Models return 503s and run out of daily requests.', "A fast model handles normal chat and a deeper model handles Think mode, each acting as the other's fallback, with retries on overload."],
      ['No quota API from Google', 'There is no endpoint that reports remaining requests.', 'Every call is logged with its token counts and compared with a configurable daily cap, so users see honest, self-tracked usage.'],
    ],
    architectureTitle: 'Architecture',
    architecture: [
      ['Frontend', 'React · TypeScript · Vite. Components for sidebar, chat window, input panel, login and settings.'],
      ['API', 'Node.js · Express · TypeScript with routes, controllers, services and JWT middleware.'],
      ['AI layer', 'Google Gemini with function calling, a tool executor and context carry-over.'],
      ['Data', 'PostgreSQL through Prisma: users, chats, messages and usage logs with cascading deletes.'],
      ['Integrations', 'GitHub OAuth, REST API, Git Trees API and code search API.'],
      ['Hosting', 'Vercel for the client and Render for the server, configured through render.yaml.'],
    ],
    endpoints: [
      ['GET', '/auth/github · /auth/github/callback · /auth/me'],
      ['POST', '/api/chat'],
      ['GET POST PATCH DELETE', '/api/chats'],
      ['GET', '/api/github/repos · files · file · tree'],
      ['GET', '/api/usage'],
    ],
    outcome: 'RepoSentry is live and open source. It shows how to give an AI model real access to a codebase without giving up control: the agent reads, reasons and writes, but a human always makes the final call. Building it end to end covered OAuth, a typed REST API, a relational schema, agent design, prompt engineering and deployment.',
    learnings: [
      'Enforce safety rules in code, never only in the prompt',
      'Do deterministic work in code and keep the model for reasoning',
      'Bound every loop, size and retry in an agent',
      'Track usage from the first version, not after the bill arrives',
    ],
    next: ['Syntax highlighting for file results', 'Rate limiting and abuse protection on public endpoints'],
    live: 'https://reposentry-ai.vercel.app/',
    github: 'https://github.com/KrishPatel511/codepilot.ai',
  },
  waldor: {
    title: 'Auralyx',
    texture: 'amber',
    sub: 'A luxury skin, hair and longevity clinic website for Ahmedabad: 22 routes, a 19-product shop, a before-and-after slider, a 10-article blog and a polished, motion-rich experience on Next.js 16.',
    facts: [
      ['Role', 'Solo developer'],
      ['Type', 'Clinic website, showcase build'],
      ['Scale', '22 routes · 454 TSX components · 4 API routes'],
      ['Stack', 'Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Zod'],
    ],
    stats: [
      ['22', 'Page routes'],
      ['7', 'Skin concern pages'],
      ['19', 'Shop products'],
      ['16', 'Legacy URL redirects'],
    ],
    image: '/projects/auralyx/home.webp',
    imageAlt: 'The Auralyx home page: a hero reading "Korean Glass Skin, Engineered in Ahmedabad" over a portrait, with a navigation bar and a Book Now button',
    overview: 'Auralyx is a multi-page website for a premium aesthetic clinic in Ahmedabad. It is the clinic\'s front door: it presents six signature treatments and seven skin concerns in a calm, high-end style, sells a small skincare and merchandise range, shows before-and-after results, introduces the team, publishes expert articles and turns visitors into consultation enquiries. I built it end to end, from the page architecture and the motion to the SEO, the security headers and the form handling.',
    challenge: 'A luxury brand cannot look or feel generic, yet the site also has to load fast, be found on Google and AI search tools, keep every older link alive and be safe to put forms on. The hard part was getting all of that from one codebase, with 22 routes that feel like one product instead of 22 separate pages.',
    pipeline: [
      ['Discover', 'The home page opens with a video hero and then walks through the clinic story, signature treatments, how it works, the doctors, transformations and patient stories.'],
      ['Explore', 'Visitors browse a treatment, or start from a skin concern such as acne or wrinkles and land on a page that connects the concern to the right care.'],
      ['Shop', 'The skincare shop has category filters, sorting, INR prices and a quick-view modal for every product.'],
      ['Trust', 'A drag-to-compare before-and-after slider, doctor profiles, FAQs and a blog of ten articles build confidence.'],
      ['Enquire', 'A validated contact form asks for name, email, phone, the treatments of interest and a message.'],
      ['Be found', 'Every page ships its own metadata and structured data, so search engines understand what the clinic offers.'],
    ],
    toolsTitle: 'Site map',
    tools: [
      ['Home', 'Hero, about, signature treatments, how it works, why choose us, doctors, transformations, success stories, blog.'],
      ['Treatments (6)', 'HydraGlass, Auralyx Signature, Microneedling, Injectables, Body Treatment and Hair Growth.'],
      ['Concerns (7)', 'Acne, acne scarring, dull skin, loose skin, premature aging, uneven skin tone and wrinkles.'],
      ['Shop (3 routes)', 'All products, skin care and merchandise, with 19 products and a quick-view modal.'],
      ['Blog', 'Ten original articles in six categories, with filters, pagination and related posts.'],
      ['Company', 'About, doctors, FAQs filtered by treatments, concerns and clinic, careers and contact.'],
    ],
    gallery: [
      ['/projects/auralyx/hydraglass.webp', 'The HydraGlass treatment page with a video hero card and treatment storytelling'],
      ['/projects/auralyx/microneedling.webp', 'The microneedling cocktail menu page with collections and myths-and-truths tabs'],
      ['/projects/auralyx/shop.webp', 'The skincare shop with category filters, sorting and product cards'],
    ],
    built: [
      'A component-driven architecture of 454 typed TSX components, grouped by page and section, with 183 data files that keep copy, images and prices apart from the layout code',
      'A shared UI kit of buttons, typography, cards, accordions, drawers, modals, sliders and form fields, so every section uses the same building blocks',
      'Six treatment pages and seven concern pages built from a shared section system, so a new page is mostly new data, not new layout',
      'Premium motion with Framer Motion and Swiper carousels, plus a reveal-on-scroll hook built on one IntersectionObserver and the CSS translate property, so 187 components fade in without an animation library or per-element scroll listeners',
      'A drag-to-compare before-and-after slider built on react-compare-slider',
      'A shop with 10 skin-care and 9 merchandise products, category filters, sorting, INR pricing and a quick-view modal',
      'A static blog of ten articles behind an async service layer, with category routes, related posts and sanitized HTML, so a CMS could be added later without touching the pages',
      'Contact and careers forms using React Hook Form and Zod, with toast feedback through Sonner',
      'Video-led treatment pages: seven short MP4 clips that total about 13 MB, so the pages feel alive without being slow',
    ],
    guardrailsTitle: 'SEO, security and speed',
    guardrails: [
      'Unique title, description and canonical URL on every page, with Open Graph and Twitter cards and a branded share image.',
      'Structured data (JSON-LD) for the clinic as a MedicalBusiness and BeautySalon, the website, each treatment as a Service, each product as a Product, and the FAQs as a FAQPage.',
      'A generated sitemap with 22 routes plus every blog article, a robots file that blocks crawling on staging and preview hosts and on /api, and an llms.txt summary for AI assistants.',
      'A strict Content Security Policy without nonces, so pages can stay statically cached. Third-party origins are limited to what the site really embeds: Google Maps and YouTube or Vimeo videos in blog posts.',
      'Six security headers on every response: the CSP, HSTS, nosniff, frame protection, a referrer policy and a locked-down permissions policy.',
      'A form spam guard: an origin and referer check, a hidden honeypot field that gets a fake success, and a limit of 5 requests per 10 minutes per IP.',
      'Server-side Zod validation for every submission, and HTML sanitizing on blog content before it is rendered.',
      'Images and videos are cached for 30 days, optimized images for 30 days, and an optional CDN origin is supported for large media.',
    ],
    challenges: [
      ['Keeping every old link alive', 'The clinic already had an older website, and moving URLs breaks bookmarks and Google results.', '16 permanent redirects map the old pages (menu, appointments, home variants and more) to the new treatment and contact pages.'],
      ['Clean blog URLs by category', 'Articles needed friendly paths that follow their category, not one flat list.', 'Rewrites map each category prefix to the blog listing and each article to the article page, while the URL stays exactly as typed.'],
      ['Beautiful but fast', 'Video, big images and heavy animation can ruin performance.', 'The videos are compressed, assets get long cache headers, images go through the Next.js optimizer, and an optional CDN origin is allowed in the CSP.'],
      ['Security without losing static pages', 'Nonce-based CSPs make every page dynamic, which costs caching.', 'The CSP uses no nonces and keeps unsafe-inline only where Next.js and Swiper need it, so pages stay statically cached. I documented that trade-off in the config.'],
      ['Bots on public forms', 'Open forms attract spam and abuse.', 'Layered defenses: origin check, honeypot and rate limiting. The limit is in memory per server instance, so the notes say Cloudflare rate limiting can sit in front for stronger protection.'],
      ['Staging getting indexed', 'A preview deploy that Google indexes can compete with the real site.', 'The robots file looks at the host: only the production domain gets allow rules and the sitemap, and every other host is blocked.'],
    ],
    architectureTitle: 'Architecture',
    architecture: [
      ['Framework', 'Next.js 16 App Router with React 19 and TypeScript, using a route group for the website.'],
      ['Styling', 'Tailwind CSS 4 with class-variance-authority, clsx and tailwind-merge for variants.'],
      ['Animation', 'Framer Motion for components, Swiper for carousels, a single-observer hook for scroll reveals and a compare slider for results.'],
      ['Content', 'Static typed data for the blog, shop and sections, with an async service layer and sanitize-html on the output.'],
      ['Forms', 'React Hook Form with Zod schemas, a shared spam guard and demo route handlers that validate and acknowledge.'],
      ['SEO', 'Dynamic sitemap, host-aware robots, canonical URLs, JSON-LD components and an llms.txt file.'],
      ['Hosting', 'Deployed on Vercel at auralyxskin.vercel.app.'],
      ['Quality', 'ESLint 9 and strict TypeScript.'],
    ],
    endpoints: [
      ['GET', '/api/blog · /api/blog/[slug]'],
      ['POST', '/api/contact'],
      ['POST', '/api/careers'],
    ],
    outcome: 'The site is live at auralyxskin.vercel.app. It gives a clinic a refined, fast and findable online presence, where treatments and skin concerns are easy to explore and every page is ready for search engines. The project let me own a whole multi-page site, from design implementation and motion to SEO, security headers and form handling.',
    learnings: [
      'A system of small, typed sections scales across dozens of similar pages',
      'Keeping content in data files makes copy and price changes safe and quick',
      'Redirects, metadata and structured data are part of the product, not an afterthought',
      'Security headers, validation and rate limiting belong in the first release',
    ],
    credit: 'A note on scope: Auralyx is a showcase build. The contact details, prices, team names and testimonials are placeholder content, and the contact and careers forms are demo endpoints. They validate input and reply, but they do not store anything or send email.',
    next: ['Connect the forms to a real mail provider and a database', 'Move rate limiting to a shared store such as Redis or Cloudflare', 'Add a CMS for the blog and online booking'],
    live: 'https://auralyxskin.vercel.app/',
    github: 'https://github.com/KrishPatel511/Auralyx',
  },
  emberleaf: {
    title: 'EMBERLEAF',
    texture: 'amber',
    sub: 'A fan-style 8-bit platformer that plays in the browser: 10 heroes, 4 worlds and 16 stages, built with React, Phaser and TypeScript, on desktop, tablet and phone.',
    facts: [
      ['Role', 'Solo developer'],
      ['Type', 'Personal game project'],
      ['Focus', 'Game development · Responsive design'],
      ['Stack', 'React 19 · TypeScript · Phaser 4 · Vite · Tailwind CSS 4'],
    ],
    stats: [
      ['10', 'Playable heroes'],
      ['16', 'Stages in 4 worlds'],
      ['5', 'Enemy types'],
      ['3', 'Screen sizes tested'],
    ],
    image: '/projects/emberleaf.jpg',
    imageAlt: 'The EMBERLEAF world map screen, showing the stages of World 1, Green Plains, and a Play button',
    overview: 'EMBERLEAF is a 2D side-scrolling platformer in the spirit of classic 8-bit adventures. You pick one of ten heroes, run and jump through four themed worlds, stomp enemies, bump blocks for coins and power-ups, and reach the flagpole at the end of each stage. World 4 ends with a boss fight. It was a learning project, and I built it end to end: the game, the menus, the touch controls and the deployment.',
    challenge: 'A game has to feel right in the first second, on any device. The hard parts were making jumping and running feel like a real platformer, keeping a game engine and a React interface from getting in each other\'s way, and making the whole thing playable with thumbs on a phone as well as with a keyboard.',
    pipeline: [
      ['Main menu', 'Play, World Map, Hero Roster, Controls, Settings and a Stage Inspector.'],
      ['Pick a hero', 'Ten heroes with different speed, jump, power and defense, and a special move on X.'],
      ['Load the stage', 'A short intro card, then the level is built in code: terrain, blocks, hazards and enemies.'],
      ['Play', 'Run, jump, stomp enemies and bump blocks, with a 300 second timer and three lives.'],
      ['Finish', 'Reach the flagpole. Pause, restart, retry and next stage are one tap away.'],
    ],
    toolsTitle: 'The ten heroes',
    tools: [
      ['RIKO', 'Balanced. Ember Burst: a short-range fire blast.'],
      ['MIKO', 'Speedster. Lightning Dash: a fast dash while invincible.'],
      ['VOLT', 'Acrobat. Thunder Leap: a big upward leap.'],
      ['BLADE', 'Ninja. Shadow Slash: a blast in front of the hero.'],
      ['AEGIS', 'Tank. Iron Barrier: a gold shield for 3.5 seconds.'],
      ['SHIN', 'Shinobi. Kunai Storm: a blast in front of the hero.'],
      ['CINDER', 'Flame Rush. Inferno Blast: a short-range blast.'],
      ['FROST', 'Ice Shield. Glacial Freeze: freezes every enemy for 3 seconds.'],
      ['AERO', 'Wind Leap. Cyclone Lift: the highest leap of all.'],
      ['TITAN', 'Heavy Brawler. Earthquake Stomp: shakes the screen and defeats every enemy.'],
    ],
    built: [
      '4 worlds with 4 stages each: Green Plains, Sunscorch Desert, Frostbite Mountain and Lava Castle, with a boss in stage 4-4',
      'Five enemy types, each with its own behaviour: walkers, shells you can kick, floating wave-flyers, fire-spitters and chargers',
      'Platforming basics done carefully: variable jump height, acceleration and momentum, brick and ? blocks, warp pipes, pits, spikes, a moving platform and a flagpole finish',
      'A power-up that makes the hero bigger so they survive a hit and can break bricks',
      'Extra screens: world map, hero select, an archive of heroes, items and enemies, a controls guide and a stage inspector',
      'Pause, restart and retry at any time, with the score, coins, time and lives shown in a HUD',
    ],
    guardrailsTitle: 'Settings and accessibility',
    guardrails: [
      'Volume, screen shake, reduced motion, high contrast and touch controls can all be changed, and are saved in the browser.',
      'Touch controls can be set to Auto, On or Off, so a touch laptop is not stuck with them.',
      'Reduced motion switches off the background drift and the menu animations.',
      'The page blocks pinch-zoom and pull-to-refresh, so gameplay is never interrupted by the browser.',
    ],
    challenges: [
      ['Two systems, one screen', 'React is great for menus and Phaser is great for games, but both want to be in charge.', 'They never touch each other\'s internals. A small event bus carries messages like score updates, game over, pause and restart, and a shared touch-input object is read by the game every frame.'],
      ['Playable on a phone', 'A keyboard game has no buttons to press on a touch screen.', 'The game is a 16:9 screen that scales to fit, with on-screen buttons that use pointer capture, so holding right and tapping jump works at the same time. In portrait the buttons dock below the game, in landscape they float over it.'],
      ['A retro look without heavy files', 'Lots of images and sounds make a game slow to load.', 'Blocks, pipes, ground tiles and clouds are drawn in code, and the sound effects are synthesized with the Web Audio API, so there is almost nothing to download.'],
      ['Making jumping feel right', 'A jump that always goes the same height feels stiff.', 'Holding the jump key jumps higher, and running builds momentum, so movement has weight and the player controls how far they go.'],
      ['Shipping it fast', 'The game engine is a big file, and it slows the first visit.', 'The build puts Phaser in its own chunk, so returning visitors load it from cache and the app code stays small.'],
    ],
    architectureTitle: 'Architecture',
    architecture: [
      ['Interface', 'React 19 and TypeScript draw the main menu, the HUD, the pause and game-over screens, the modals and the touch controls.'],
      ['Game', 'Phaser 4 runs one play scene: the terrain, blocks, enemies, the player, the camera, specials, damage and the boss.'],
      ['The bridge', 'An event bus for messages between React and Phaser, and a shared touch-input object that the game reads each frame.'],
      ['Audio', 'Sound effects are generated live with the Web Audio API, with a small helper for menu clicks.'],
      ['Styling', 'Tailwind CSS 4 and hand-written CSS. The game uses a unit equal to 1% of its width, so text and buttons scale with the screen.'],
      ['Hosting', 'A static Vite build on Vercel, redeployed on every push to main.'],
    ],
    outcome: 'EMBERLEAF is live and playable on desktop, tablet and phone. It was a chance to work on things a web app does not need: a game loop, physics, input from keyboards and fingers, and a screen that has to feel right at every size. I tested it at a desktop size, a phone in landscape and a phone in portrait.',
    learnings: [
      'Keep the game engine and the interface separate, and let a small message channel connect them',
      'Draw simple things in code and synthesize sound, so there is almost nothing to download',
      'Design for thumbs from the start, not as an afterthought',
      'Small details in how a jump feels matter more than extra features',
    ],
    credit: 'Terrain and item art is Kenney\'s "Platformer Art: Pixel" (CC0). The hero animation sheets are from the free Ozzbit Games pack, credited to Ozzbit Games and used for personal, non-commercial purposes. This is an independent, fan-style project made for learning and fun. It is not affiliated with or endorsed by Nintendo.',
    live: 'https://supermario-orpin.vercel.app/',
    liveLabel: 'Play the Game',
    github: 'https://github.com/KrishPatel511/supermario',
  },
  portfolio: {
    title: 'Krish Patel Portfolio',
    texture: 'emerald',
    sub: 'The site you are on right now: a hand-built, interactive developer portfolio with a living sky, a WebGL cursor, synthesized sound, a real map and a smooth light and dark theme.',
    facts: [
      ['Role', 'Designer and developer'],
      ['Type', 'Personal product, built from scratch'],
      ['Focus', 'Front-end craft · Interaction design'],
      ['Stack', 'React 19 · Vite 8 · GSAP · Framer Motion · WebGL · MapLibre'],
    ],
    stats: [
      ['5', 'Main pages plus case studies'],
      ['8', 'Synthesized sounds'],
      ['2', 'Themes with animated switch'],
      ['7', 'Runtime dependencies'],
    ],
    image: '/projects/portfolio.jpg',
    imageAlt: 'Krish Patel portfolio home page with a sky, clouds and rainbow',
    overview: 'A portfolio should show how someone builds, not just say it. This site is my own product: every page, animation, sound and interaction is built by hand with React, with no UI kit and no CSS framework. It holds my story, projects, experience, skills and contact details, and the way it looks, moves and sounds is itself a demonstration of the work I do. It is the main project on this page because you are using it right now.',
    challenge: 'Most developer portfolios look alike. I wanted one that is memorable and personal, yet still fast, accessible and easy to navigate. That meant combining heavy ideas such as WebGL fluid, canvas art, 3D cards, real maps and audio without hurting performance, losing keyboard access or breaking on mobile.',
    pipeline: [
      ['Arrive', 'A layered SVG sky with drifting clouds, a generative rainbow and a clickable mascot welcomes the visitor.'],
      ['Navigate', 'A gooey navigation pill, a Ctrl or Cmd + K search and a mobile menu reach every page quickly.'],
      ['Explore', 'The About page is a grid of interactive cards: a map, a drum pad, a flag, a chai counter and more.'],
      ['Learn', 'Projects open into in-depth case studies; skills flip like cards to reveal how I use each tool.'],
      ['Trust', 'Experience, education and certifications sit on a timeline with real logos.'],
      ['Connect', 'The contact page offers email, links, a downloadable resume and a pre-filled message form.'],
    ],
    toolsTitle: 'Signature features',
    tools: [
      ['Splash cursor', 'A WebGL2 fluid simulation with bloom and low, medium and high quality tiers follows the pointer.'],
      ['Generative rainbow', 'A canvas of dashes on concentric arcs, steered by the mouse, with a configurator panel.'],
      ['Gooey navigation', 'A liquid-style pill with themed palettes for dark and light mode.'],
      ['Masked headings', 'Page titles use a GSAP-driven spotlight mask over textured fills.'],
      ['Tilted cards', 'Skill cards tilt in 3D with glare and shadow, then flip to reveal a note on the back.'],
      ['Real map', 'A MapLibre map on CARTO tiles draws a line from Ahmedabad to the visitor\'s location.'],
      ['Synthesized sound', 'Pops, chimes, whooshes and four drum sounds generated live with the Web Audio API.'],
      ['Themed everything', 'A light and dark theme that animates smoothly across every color at once.'],
    ],
    built: [
      'A hash-based router written from scratch in a small map of pages, with the right nav item highlighted even on case-study pages',
      'A design-token system in CSS custom properties, so colors, spacing and type stay consistent across 23 stylesheets',
      'A bento-style About page of interactive cards, including a playable drum pad on the Q, W, E and R keys, a rippling India flag, a visitor map and a chai counter',
      'Layered SVG cloudscape, mascot with confetti on click, and a generative canvas rainbow ported from an interaction I admire',
      'Projects page with showcase cards, plus in-depth case studies with stats, flow diagrams, architecture cards and problem-and-solution blocks',
      'Skills page with category tabs and 3D flip cards, plus a command-style search modal for jumping anywhere',
      'Experience page with a timeline, education logos and certification cards, and a contact page with a resume download',
    ],
    guardrailsTitle: 'Performance and accessibility',
    guardrails: [
      'Sounds are generated with oscillators, so there are no audio files to download, and sound can be switched off and the choice is remembered.',
      'The audio context is created only after a user action, which follows browser autoplay rules.',
      'The WebGL cursor is built with low, medium and high quality tiers, so the cost of the simulation can be tuned.',
      'Motion-heavy components check for the reduced-motion preference, and 130+ aria and role attributes support screen readers.',
      'The map library loads as its own chunk and the visitor lookup uses an abort controller, so a slow network never blocks the page.',
      'Theme and sound choices persist in local storage, and the first theme follows the visitor\'s system preference.',
      'The layout adapts from large screens down to phones, with a dedicated mobile menu.',
    ],
    challenges: [
      ['Switching theme without a flash', 'Swapping CSS variables normally snaps colors instantly and breaks gradients.', 'Every color token is registered with @property so the browser can tween them, animating gradients, fills and borders together.'],
      ['Audio without audio files', 'Sound effects add weight and licensing questions.', 'The Web Audio API synthesizes each sound from oscillators and gain envelopes, with a global on and off switch.'],
      ['A real map with no API key', 'Map services often need paid keys and tokens.', 'MapLibre GL with free CARTO basemaps, a theme-aware style and a simple distance calculation, with a "you are right here" case for nearby visitors.'],
      ['Heavy visuals on weak devices', 'Fluid simulation and canvas art can drop frames.', 'Quality tiers for the simulation, passive scroll listeners and cleanup of every listener on unmount keep it smooth.'],
      ['Routing without a library', 'A tiny site does not need a full router.', 'A small path-to-page map resolves clean URLs, shows a real 404 for unknown paths, scrolls to the top and keeps the nav highlight correct.'],
      ['A contact form that cannot be abused', 'Public forms attract spam, and a mailto link loses the message if no mail app is set up.', 'A single Vercel function validates the message, saves it to Supabase and emails it through Resend, and the resume is a direct PDF download.'],
    ],
    architectureTitle: 'Architecture',
    architecture: [
      ['Framework', 'React 19 with Vite 8 and the React plugin, using functional components and hooks.'],
      ['Styling', 'Hand-written CSS with design tokens, no framework, and a dedicated theme-transition layer.'],
      ['Animation', 'GSAP, Framer Motion, CSS keyframes and canvas for different jobs.'],
      ['Graphics', 'WebGL2 shaders, 2D canvas, inline SVG and canvas-confetti.'],
      ['Audio', 'A small SoundController class over the Web Audio API, wrapped in a React context.'],
      ['Maps', 'MapLibre GL with CARTO tiles and an IP-based visitor lookup.'],
      ['State', 'Theme and sound contexts with local storage persistence.'],
      ['Tooling', 'Oxlint for linting, Vite for fast builds, and Git for version control.'],
    ],
    endpoints: [
      ['/', 'Story, interactive cards, map and drum pad'],
      ['/projects', 'Showcase cards and in-depth case studies'],
      ['/experience', 'Timeline, education and certifications'],
      ['/skills', 'Flip cards grouped by category'],
      ['/contact', 'Email, links, resume and message form'],
    ],
    endpointsHead: ['Route', 'Page'],
    outcome: 'The portfolio is a complete, working product that I designed, built and maintain alone. It shows the full range of my front-end work: architecture, design systems, animation, graphics, audio, accessibility and performance, all in one codebase of 14,000+ lines. Most importantly it is the proof behind everything else on this site.',
    learnings: [
      'Delight and performance can coexist when every effect has a budget',
      'Design tokens make a big visual change a small code change',
      'Accessibility and reduced motion are part of the design, not a patch',
      'Studying great interactions, then rebuilding them, is the fastest way to learn',
    ],
    credit: 'Several interactions, such as the sound design, the rainbow configurator and the smooth theme switch, are rebuilds inspired by joshwcomeau.com, written in my own code as a way to learn the techniques.',
    next: ['Add analytics', 'Move case-study content into data files and add a blog', 'Add automated accessibility and performance checks'],
    github: 'https://github.com/KrishPatel511/portfolio2026',
    live: 'https://www.krishpatel.website/',
    liveLabel: 'Live Website',
  },
};

const Checks = ({ items }) => (
  <ul className="pg-checks">
    {items.map((t) => <li key={t}><FiCheck size={16} /><span>{t}</span></li>)}
  </ul>
);

export const ProjectCaseStudy = ({ data }) => (
  <main id="main-content" className="pg-wrapper">
    <div className="pg-container pg-container--narrow">
      <a className="pg-back" href="/projects" onClick={() => soundFx.playPop()}>
        <FiArrowLeft size={15} /> All projects
      </a>

      <header className="pg-header">
        <HeaderSplash />
        <span className="pg-kicker">Case Study</span>
        <PageTitle text={data.title} texture={data.texture} />
        <p className="pg-sub">{data.sub}</p>
      </header>

      <dl className="pg-facts">
        {data.facts.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>

      {data.stats && (
        <div className="pg-stats">
          {data.stats.map(([n, l]) => (
            <div key={l}><strong>{n}</strong><span>{l}</span></div>
          ))}
        </div>
      )}

      <div className="pg-media pg-media--single">
        <img src={data.image} alt={data.imageAlt} loading="lazy" />
      </div>

      {data.gallery && (
        <div className="pg-media pg-gallery">
          {data.gallery.map(([src, alt]) => <img key={src} src={src} alt={alt} loading="lazy" decoding="async" />)}
        </div>
      )}

      {data.overview && <section className="pg-block"><h2>Overview</h2><p>{data.overview}</p></section>}

      <section className="pg-block"><h2>The challenge</h2><p>{data.challenge}</p></section>

      {data.pipeline && (
        <section className="pg-block">
          <h2>How it works</h2>
          <ol className="pg-steps">
            {data.pipeline.map(([t, d], i) => (
              <li key={t}><span className="pg-step-n">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>
            ))}
          </ol>
        </section>
      )}

      {data.tools && (
        <section className="pg-block">
          <h2>{data.toolsTitle}</h2>
          <div className="pg-grid">
            {data.tools.map(([n, d]) => (
              <div key={n} className="pg-card"><code>{n}</code><p>{d}</p></div>
            ))}
          </div>
        </section>
      )}

      <section className="pg-block"><h2>What I built</h2><Checks items={data.built} /></section>

      {data.guardrails && (
        <section className="pg-block"><h2>{data.guardrailsTitle}</h2><Checks items={data.guardrails} /></section>
      )}

      {data.challenges && (
        <section className="pg-block">
          <h2>Problems I solved</h2>
          <div className="pg-problems">
            {data.challenges.map(([t, p, s]) => (
              <article key={t} className="pg-problem">
                <h3>{t}</h3>
                <p><b>Problem.</b> {p}</p>
                <p><b>Solution.</b> {s}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {data.architecture && (
        <section className="pg-block">
          <h2>{data.architectureTitle}</h2>
          <div className="pg-grid">
            {data.architecture.map(([n, d]) => (
              <div key={n} className="pg-card"><h3>{n}</h3><p>{d}</p></div>
            ))}
          </div>
          {data.endpoints && (
            <table className="pg-table">
              <thead><tr>{(data.endpointsHead || ['Method', 'Endpoints']).map((h) => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>{data.endpoints.map(([m, e]) => <tr key={e}><td>{m}</td><td><code>{e}</code></td></tr>)}</tbody>
            </table>
          )}
        </section>
      )}

      {data.process && <section className="pg-block"><h2>How I worked</h2><Checks items={data.process} /></section>}

      <section className="pg-block"><h2>Outcome</h2><p>{data.outcome}</p></section>

      {data.learnings && (
        <section className="pg-block"><h2>What I learned</h2><Checks items={data.learnings} /></section>
      )}

      {data.credit && <p className="pg-credit">{data.credit}</p>}

      {data.next && (
        <section className="pg-block"><h2>What is next</h2><Checks items={data.next} /></section>
      )}

      <div className="pg-actions">
        {data.live && (
          <StarButton as="a" primary href={data.live} target="_blank" rel="noreferrer" onClick={() => soundFx.playPop()}>
            <FiExternalLink size={14} /><span>{data.liveLabel || 'Live Demo'}</span>
          </StarButton>
        )}
        <StarButton as="a" primary={!data.live} href={data.github} target="_blank" rel="noreferrer" onClick={() => soundFx.playPop()}>
          <FiGithub size={14} /><span>Source Code</span>
        </StarButton>
        <StarButton as="a" href="/projects" onClick={() => soundFx.playPop()}>See other projects</StarButton>
      </div>
    </div>
  </main>
);
