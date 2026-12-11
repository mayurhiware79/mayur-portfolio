const fs = require('fs');
const path = require('path');

const newProjects = [
  {
    num: '10',
    id: 'agrotalk',
    title: 'AgroTalk Assist',
    badge: 'Runner-up · AMJ-NEXATHON',
    category: 'AI application',
    line: 'Agricultural advice through multilingual voice, with offline features and market information.',
    story: 'AgroTalk Assist is a multilingual voice-first agricultural advisory system designed for farmers. It provides real-time crop disease diagnosis, localized market rates, and weather alerts using on-device and edge AI models.',
    features: [
      'Multilingual voice interaction for hands-free field use',
      'Offline-first RAG architecture with local Ollama models',
      'Market price tracking and localized weather intelligence'
    ],
    contribution: [
      'Built the React frontend with voice input capture',
      'Integrated FastAPI backend with Ollama and Qdrant vector database',
      'Configured offline model caching and deployment'
    ],
    accent: '#7FBF00',
    status: 'Competition build',
    href: 'https://agro-talk.web.app',
    image: '../images/agrotalk-shot.webp',
    chips: ['React', 'TypeScript', 'FastAPI', 'Ollama', 'Qdrant'],
    nextId: 'cyberwing',
    nextTitle: 'CyberWing',
    nextColor: '#6B7684'
  },
  {
    num: '11',
    id: 'cyberwing',
    title: 'CyberWing',
    badge: '1st place · Cybernathon ’26',
    category: 'Offline AI tool',
    line: 'Local analysis of forensic documents, with structured PDF and DOCX reports.',
    story: 'CyberWing is an offline forensic document intelligence tool developed during Cybernathon 2026. It enables cyber investigation teams to securely process, search, and extract evidence timelines from unstructured forensic reports entirely on local hardware.',
    features: [
      'Completely offline forensic document ingestion and processing',
      'Timeline generation and entity cross-referencing',
      'Automated structured report generation in PDF and DOCX formats'
    ],
    contribution: [
      'Engineered local LLM retrieval pipeline with LangFlow and Qdrant',
      'Built forensic document parsing engine in Python & FastAPI',
      'Designed responsive analysis dashboard with React'
    ],
    accent: '#6B7684',
    status: 'Competition build',
    href: null,
    image: '../images/cynex-shot.jpg',
    chips: ['React', 'FastAPI', 'Python', 'Ollama', 'LangFlow', 'Qdrant'],
    nextId: 'electrizz',
    nextTitle: 'Electrizz',
    nextColor: '#22C55E'
  },
  {
    num: '12',
    id: 'electrizz',
    title: 'Electrizz',
    badge: 'Concept / prototype',
    category: 'Service concept',
    line: 'A pitch and frontend prototype for a verified EV mechanic network.',
    story: 'Electrizz explores an on-demand roadside assistance and certified technician network for electric two-wheelers and four-wheelers. The concept pairs immediate breakdown support with verified EV battery and powertrain diagnostics.',
    features: [
      'Verified EV mechanic directory and booking flow',
      'SOS breakdown request dispatching concept',
      'Battery health and charger locator prototype'
    ],
    contribution: [
      'Designed complete UI/UX flow and visual identity',
      'Developed frontend interactive prototype with HTML, CSS, and JavaScript',
      'Configured Firebase backend and deployed prototype to web'
    ],
    accent: '#22C55E',
    status: 'Concept / prototype',
    href: 'https://eletrizz.web.app',
    image: '../images/eletrizz-shot.webp',
    chips: ['JavaScript', 'HTML & CSS', 'Firebase'],
    nextId: 'shan-enterprises',
    nextTitle: 'Shan Enterprises',
    nextColor: '#FF5400'
  },
  {
    num: '13',
    id: 'shan-enterprises',
    title: 'Shan Enterprises',
    badge: 'Published',
    category: 'Client website',
    line: 'A company website covering the public interface, backend, administration, and deployment.',
    story: 'Shan Enterprises is a comprehensive corporate web presence built for a manufacturing and trading firm. It provides a client-facing product showcase, an administrative inquiry portal, and direct customer communication channels.',
    features: [
      'Corporate catalog with category filtering and specification sheets',
      'Inquiry pipeline and quote generation flow',
      'Mobile-responsive layout with performance optimization'
    ],
    contribution: [
      'Architected React client with Node.js backend services',
      'Configured Firebase Firestore data schema and security rules',
      'Handled DNS, SSL provisioning, and production deployment'
    ],
    accent: '#FF5400',
    status: 'Published',
    href: 'https://shan.enterprises',
    image: '../images/shan-enterprises-shot.webp',
    chips: ['React', 'Node.js', 'Firebase'],
    nextId: 'expenza',
    nextTitle: 'Expenza AI',
    nextColor: '#7B8794'
  },
  {
    num: '14',
    id: 'expenza',
    title: 'Expenza AI',
    badge: 'Unfinished prototype',
    category: 'Finance prototype',
    line: 'My first build: a dashboard exploring spending, merchant information, and AI-assisted insights.',
    story: 'Expenza AI represents my inaugural software project: a personal finance tracker that experiments with smart merchant categorisation, monthly recurring expense detection, and visual cash-flow projections.',
    features: [
      'Transaction logging and automated merchant categorisation',
      'Interactive visual charts using Recharts',
      'Predictive recurring expense alerts'
    ],
    contribution: [
      'Implemented dashboard interface using Vite, React, and TailwindCSS',
      'Designed animated UI transitions with Framer Motion',
      'Connected authentication and cloud data persistence via Firebase'
    ],
    accent: '#7B8794',
    status: 'Unfinished prototype',
    href: 'https://expenzaai.web.app',
    image: '../images/expenza-shot.webp',
    chips: ['React', 'Vite', 'TailwindCSS', 'Framer Motion', 'Firebase'],
    nextId: 'portfolio',
    nextTitle: 'This portfolio',
    nextColor: '#8ED462'
  },
  {
    num: '15',
    id: 'portfolio',
    title: 'This portfolio',
    badge: 'Personal project',
    category: 'Personal website',
    line: 'This portfolio: project stories, a responsive design system, and scroll-driven motion.',
    story: 'The site you are currently exploring: a bespoke personal portfolio crafted with a tactile editorial design system, interactive 3D card deck, scroll-driven GSAP timelines, and in-depth project studies.',
    features: [
      'Custom 3D rotating hero deck showcasing 15 featured projects',
      'Scroll-driven horizontal showcase reel and live interactive build study',
      'Responsive design system with dynamic theme color switching'
    ],
    contribution: [
      'Designed end-to-end user experience, typography, and motion system',
      'Engineered buttery 60fps GSAP ScrollTrigger timelines',
      'Implemented modular HTML5/CSS3 architecture'
    ],
    accent: '#8ED462',
    status: 'Personal project',
    href: 'https://github.com/adhivishnuM/portfolio',
    image: '../images/portfolio-shot.webp',
    chips: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'TailwindCSS'],
    nextId: 'clubanva',
    nextTitle: 'Club Anva',
    nextColor: '#FF007F'
  }
];

function generateHtml(p) {
  const visitBtn = p.href ? `
    <a href="${p.href}" target="_blank" rel="noopener noreferrer" data-mast-pop="true" class="pill border-[1.5px] bg-transparent text-cream" style="border-color:${p.accent}">
      Visit site
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
    </a>` : '';

  const chipsList = p.chips.map(chip => `
    <li>
      <span class="t-label flex min-h-10 items-center gap-2 rounded-full border border-cream/25 px-4 text-cream/90 transition-colors duration-300 hover:border-cream">
        ${chip}
      </span>
    </li>
  `).join('');

  const featuresList = p.features.map((feat, i) => `
    <li data-reveal="true" class="flex items-baseline gap-5 border-b border-night-soft py-5 last:border-0">
      <span class="t-micro tnum shrink-0" style="color:${p.accent}">0${i + 1}</span>
      <span class="t-body text-cream/90">${feat}</span>
    </li>
  `).join('');

  const contribList = p.contribution.map((item, i) => `
    <li data-reveal="true" class="flex items-baseline gap-5 border-b border-night-soft py-5 last:border-0">
      <span class="t-micro tnum shrink-0" style="color:${p.accent}">0${i + 1}</span>
      <span class="t-body text-cream/90">${item}</span>
    </li>
  `).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="preload" href="../fonts/inter-latin.woff2" as="font" crossorigin="" type="font/woff2">
  <link rel="stylesheet" href="../css/main.css">
  <title>${p.title} &mdash; Adhivishnu M</title>
  <meta name="description" content="${p.line}">
  <link rel="canonical" href="https://adhivishnuportfolio.web.app/work/${p.id}.html">
  <meta property="og:title" content="${p.title} &mdash; Adhivishnu M">
  <meta property="og:description" content="${p.line}">
  <meta property="og:url" content="https://adhivishnuportfolio.web.app/work/${p.id}.html">
  <meta property="og:image" content="${p.image}">
  <meta property="og:type" content="article">
  <link rel="icon" href="../images/icon.svg" sizes="any" type="image/svg+xml">
  <script src="../js/gsap.min.js"></script>
  <script src="../js/ScrollTrigger.min.js"></script>
  <script src="../js/case-study.js" defer></script>
</head>
<body>
  <main class="bg-night text-cream" style="--accent:${p.accent}">
    <header class="relative overflow-hidden">
      <div data-ghost="true" aria-hidden="true" class="pointer-events-none absolute inset-x-0 bottom-[-0.12em] whitespace-nowrap text-[16vw] font-medium leading-none tracking-[-0.05em] opacity-[0.08]" style="color:${p.accent}">
        ${p.title} &middot; ${p.title} &middot; ${p.title} &middot; ${p.title} &middot; ${p.title} &middot; 
      </div>
      <div class="wrap relative pb-[clamp(56px,9vw,120px)] pt-[clamp(24px,4vw,44px)]">
        <div data-mast-fade="true" class="flex items-center justify-between gap-6">
          <a class="t-micro inline-flex min-h-11 items-center gap-2 rounded-full border border-cream/25 px-4 transition-colors duration-300 hover:border-cream" href="../index.html#work">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-left" aria-hidden="true"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>
            All work
          </a>
          <span class="t-micro tnum text-fog">${p.num}<span class="opacity-60"> / 15</span></span>
        </div>
        <p data-mast-fade="true" class="t-body mt-[clamp(40px,7vw,84px)]" style="color:${p.accent}">${p.category}</p>
        <h1 data-mast-title="true" class="mt-4 max-w-[12ch] text-[clamp(2.9rem,12vw,10rem)] font-medium leading-[0.92] tracking-[-0.05em]">${p.title}</h1>
        <p class="t-sub mt-7 max-w-[46ch] text-cream/75">
          <span data-mast-fade="true" class="block">${p.line}</span>
        </p>
        <div class="mt-[clamp(28px,5vw,52px)] flex flex-wrap items-center gap-3">
          <span data-mast-pop="true" class="t-micro inline-flex min-h-10 items-center gap-2.5 rounded-full border border-cream/25 px-4">
            <span class="relative inline-flex h-2 w-2" aria-hidden="true">
              <span class="live-ring absolute inset-0 rounded-full border" style="border-color:${p.accent}"></span>
              <span class="h-2 w-2 rounded-full" style="background:${p.accent}"></span>
            </span>
            ${p.status}
          </span>
          ${visitBtn}
        </div>
      </div>
    </header>

    <div class="wrap">
      <div data-reveal="lift" class="overflow-hidden rounded-[14px] bg-night-soft p-[clamp(6px,0.9vw,10px)]">
        <div class="relative aspect-[16/10] w-full overflow-hidden rounded-[9px]">
          <img alt="Screenshot of ${p.title}" decoding="async" class="h-full w-full object-cover object-top" src="${p.image}">
        </div>
      </div>
    </div>

    <section class="wrap py-[clamp(56px,8vw,112px)]">
      <h2 class="t-sm flex items-baseline gap-2.5 text-fog">
        <span aria-hidden="true" style="color:${p.accent}">{</span>The story<span aria-hidden="true" style="color:${p.accent}">}</span>
      </h2>
      <p data-reveal="true" class="mt-8 max-w-[36ch] text-[clamp(1.55rem,3.4vw,2.7rem)] font-medium leading-[1.22] tracking-[-0.025em]">
        ${p.story}
      </p>
    </section>

    <div class="wrap border-t border-night-soft" aria-hidden="true"></div>

    <section class="wrap grid grid-cols-1 gap-x-20 gap-y-14 py-[clamp(56px,8vw,104px)] md:grid-cols-2">
      <div>
        <h2 class="t-sm flex items-baseline gap-2.5 text-fog">
          <span aria-hidden="true" style="color:${p.accent}">{</span>What it does<span aria-hidden="true" style="color:${p.accent}">}</span>
        </h2>
        <ol class="mt-8" role="list">
          ${featuresList}
        </ol>
      </div>

      <div>
        <h2 class="t-sm flex items-baseline gap-2.5 text-fog">
          <span aria-hidden="true" style="color:${p.accent}">{</span>My contribution<span aria-hidden="true" style="color:${p.accent}">}</span>
        </h2>
        <ol class="mt-8" role="list">
          ${contribList}
        </ol>
      </div>
    </section>

    <div class="wrap border-t border-night-soft" aria-hidden="true"></div>

    <section class="wrap py-[clamp(48px,7vw,96px)]">
      <h2 class="t-sm flex items-baseline gap-2.5 text-fog">
        <span aria-hidden="true" style="color:${p.accent}">{</span>Built with<span aria-hidden="true" style="color:${p.accent}">}</span>
      </h2>
      <ul class="mt-8 flex flex-wrap gap-x-2.5 gap-y-3" role="list">
        ${chipsList}
      </ul>
    </section>

    <div class="wrap border-t border-night-soft" aria-hidden="true"></div>

    <nav aria-label="More work" class="wrap py-[clamp(64px,9vw,128px)]">
      <p class="t-sm flex items-baseline gap-2.5 text-fog">
        <span aria-hidden="true" style="color:${p.nextColor}">{</span>Next project<span aria-hidden="true" style="color:${p.nextColor}">}</span>
      </p>
      <a class="group mt-6 block" href="${p.nextId}.html">
        <span class="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-6">
          <span class="block max-w-[14ch] text-[clamp(2.4rem,8vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.04em] transition-transform duration-500 ease-out group-hover:translate-x-3" style="color:${p.nextColor}">
            ${p.nextTitle}
          </span>
          <span class="flex h-14 w-14 shrink-0 items-center justify-center self-center rounded-full border border-cream/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-cream" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
          </span>
        </span>
      </a>
    </nav>

    <footer class="border-t border-night-soft">
      <div class="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-7">
        <p class="t-micro text-fog">Adhivishnu M</p>
        <a class="u-link t-micro" href="../index.html#work">All work</a>
      </div>
    </footer>
  </main>
</body>
</html>`;
}

newProjects.forEach(p => {
  const filePath = path.join(__dirname, '..', 'work', `${p.id}.html`);
  fs.writeFileSync(filePath, generateHtml(p));
  console.log(`Created work/${p.id}.html`);
});
