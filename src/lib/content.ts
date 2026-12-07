/** Every word on the page lives here, so the components stay free of copy. */

export const PROFILE = {
  name: 'Ryan Valencia',
  role: 'Software developer',
  location: 'Bacolod City, Philippines',
  email: 'ryanvalencia709@gmail.com',
  github: 'https://github.com/ritsukasu',
  linkedin: 'https://www.linkedin.com/in/ryan-valencia-164725307/',
  resume: '/resume-ryan-valencia.pdf',
} as const;

/** The HOME module's one big line — plain-italic, not ASCII art (the reference site has none).
 *  A real question rather than a tagline, same register as the reference's own. */
export const HOME_QUESTION = 'What should software feel like when it stays out of your way?';

export const STATEMENT =
  'A software developer in Bacolod City, Philippines. I build web and mobile apps and the tools around them, and I keep the source open so you can read how each one works.';

/** `$ cat about.md` in the ABOUT module. Kept to facts already on file — no invented biography. */
export const ABOUT = [
  'I work across the stack: mobile apps, browser-based tools, and the odd game or 3D experiment.',
  'Most of what I ship is open source -- every project in /work/ links straight to its code.',
] as const;

/** The status bar's fields, in the reference site's own order (SYS.NAME, STATUS, SYS.NODE,
 *  LOCATION, FOCUS, CONTACT) — Ryan's own values in place of its product-focused ones, STATUS as
 *  the HTTP-style "200" rather than a word, and SYS.NODE as his handle. */
export const STATUS = [
  { label: 'SYS.NAME', value: 'RYAN_OS v3.0.0' },
  { label: 'STATUS', value: '200' },
  { label: 'SYS.NODE', value: 'ritsukasu' },
  { label: 'LOCATION', value: 'Bacolod City, PH' },
  { label: 'FOCUS', value: 'Web -- Mobile -- Dev tools' },
  { label: 'CONTACT', value: PROFILE.email },
] as const;

/** `$ ls ./featured` on HOME — a small grid of highlight cards above the full work index.
 *  Project ids must exist in PROJECTS. */
export const FEATURED = ['taskbound', 'uml-designer', 'texflow', 'the-thinker'] as const;

export type Project = {
  id: string;
  name: string;
  kind: string;
  /** File extension for the work index — a stand-in for the project's category, the way
   *  zui.ooo gives each project file a made-up extension of its own (.app, .plt, .imu). */
  ext: string;
  /** Folder the work index groups this project under. */
  folder: string;
  statement: string;
  stack: readonly string[];
  /** Omitted when there's no real screenshot on file yet — never a placeholder graphic standing
   *  in for one. */
  image?: { src: string; width: number; height: number };
  url: string;
  links: readonly { label: string; href: string }[];
};

/** One-line description shown after each folder heading in the work index, e.g.
 *  "./mobile/ -- apps you carry around". */
export const FOLDERS: Record<string, string> = {
  './mobile/': 'apps you carry around',
  './tools/': 'things that help other builders build',
  './games/': 'built for the fun of it',
  './web/': 'runs in the browser, nowhere else to install',
  './apps/': 'full systems, front end to database',
};

export const PROJECTS: readonly Project[] = [
  {
    id: 'taskbound',
    name: 'TaskBound',
    kind: 'Mobile app',
    ext: 'app',
    folder: './mobile/',
    statement:
      'A mobile task manager with a calendar, a dashboard and a built-in focus timer. Firebase sign-in, Firestore storage and four themes.',
    stack: ['React Native', 'Firebase'],
    image: { src: '/work/taskbound.webp', width: 1800, height: 1125 },
    url: 'https://snack.expo.dev/@ritsukasu/taskbound---task-management-system?platform=web',
    links: [
      { label: 'Try it', href: 'https://snack.expo.dev/@ritsukasu/taskbound---task-management-system?platform=web' },
      { label: 'Source', href: 'https://github.com/ritsukasu/Taskbound' },
    ],
  },
  {
    id: 'uml-designer',
    name: 'UML Designer',
    kind: 'Developer tool',
    ext: 'tool',
    folder: './tools/',
    statement:
      'UML diagrams your coding agent writes as JSON, delivered as one interactive offline HTML file. Exports to PlantUML, Mermaid and JSON.',
    stack: ['HTML', 'Node.js', 'No dependencies'],
    image: { src: '/work/uml-designer.webp', width: 1800, height: 978 },
    url: 'https://ritsukasu.github.io/UML-Designer/',
    links: [
      { label: 'Live', href: 'https://ritsukasu.github.io/UML-Designer/' },
      { label: 'Source', href: 'https://github.com/ritsukasu/UML-Designer' },
    ],
  },
  {
    id: 'shape-survivor',
    name: 'Shape Survivor',
    kind: 'Game',
    ext: 'game',
    folder: './games/',
    statement:
      'A survival game made with Pygame. A lone circle fights procedurally drawn polygons, from 3 to 10 sides, and the waves escalate every 60 seconds.',
    stack: ['Python', 'Pygame'],
    image: { src: '/work/shape-survivor.webp', width: 900, height: 562 },
    url: 'https://github.com/ritsukasu/shape-survivor',
    links: [{ label: 'Source', href: 'https://github.com/ritsukasu/shape-survivor' }],
  },
  {
    id: 'pagewright',
    name: 'Pagewright',
    kind: 'Web tool',
    ext: 'web',
    folder: './web/',
    statement:
      'A free PDF editor with 26 tools: annotate, fill forms, sign, redact and convert to Word and Excel. It all runs in the browser, so your files never leave your device.',
    stack: ['JavaScript'],
    image: { src: '/work/pagewright.webp', width: 1800, height: 1125 },
    url: 'https://github.com/ritsukasu/Pagewright',
    links: [{ label: 'Source', href: 'https://github.com/ritsukasu/Pagewright' }],
  },
  {
    id: 'texflow',
    name: 'Texflow',
    kind: 'Web tool',
    ext: 'web',
    folder: './web/',
    statement:
      'A self-hostable LaTeX editor with a live PDF preview, autosave, errors that point at the right line and citation-aware autocomplete.',
    stack: ['JavaScript', 'LaTeX'],
    image: { src: '/work/texflow.webp', width: 1800, height: 1125 },
    url: 'https://github.com/ritsukasu/Texflow',
    links: [{ label: 'Source', href: 'https://github.com/ritsukasu/Texflow' }],
  },
  {
    id: 'quantix',
    name: 'Quantix',
    kind: 'Full-stack app',
    ext: 'sys',
    folder: './apps/',
    statement:
      'Inventory, orders and purchasing for a shop: a customer storefront and an admin console sharing one Supabase database, with stock, restocking and support built in.',
    stack: ['Python', 'Reflex', 'Supabase'],
    image: { src: '/work/quantix.webp', width: 1800, height: 833 },
    url: 'https://quantix-uhda.onrender.com',
    links: [
      { label: 'Live', href: 'https://quantix-uhda.onrender.com' },
      { label: 'Source', href: 'https://github.com/ritsukasu/Quantix' },
    ],
  },
  {
    id: 'the-thinker',
    name: 'The Thinker',
    kind: 'Showcase site',
    ext: 'r3f',
    folder: './web/',
    statement:
      'A scroll-driven 3D study of Rodin’s The Thinker. Four chapters of text while the model turns beside them.',
    stack: ['TypeScript', 'React Three Fiber', 'Anime.js'],
    image: { src: '/work/the-thinker.webp', width: 1800, height: 1125 },
    url: 'https://ritsukasu.github.io/The-Thinker-Showcase/',
    links: [
      { label: 'Live', href: 'https://ritsukasu.github.io/The-Thinker-Showcase/' },
      { label: 'Source', href: 'https://github.com/ritsukasu/The-Thinker' },
    ],
  },
];

export const TOOLS: readonly { label: string; items: readonly string[] }[] = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'C#', 'C++', 'PHP', 'Rust', 'SQL'],
  },
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'Vue', 'Angular', 'React Native', 'Swift', 'Tailwind CSS', 'GSAP', 'Three.js'],
  },
  {
    label: 'Backend',
    items: ['tRPC', 'Drizzle', 'Prisma', 'Firebase', 'Supabase', 'Django', 'Laravel', 'Reflex', 'MongoDB'],
  },
];

export const SOCIALS = [
  { label: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: 'github', href: PROFILE.github },
  { label: 'linkedin', href: PROFILE.linkedin },
] as const;

/** The boot sequence played once per visit before the shell appears — ties the "RYAN_OS" framing
 *  together instead of just labeling the status bar with it. Plain system-log phrasing, not
 *  personality copy. */
export const BOOT_LINES = [
  'RYAN_OS v3.0.0 booting...',
  'mounting ./work ./about ./resume ... ok',
  'starting command shell ... ok',
] as const;

/** `?` easter egg — a short, rotating line, picked at random each time. Generic developer humor,
 *  not a claim about Ryan himself. */
export const FORTUNES = [
  'there are only two hard problems: naming things, and off-by-one errors.',
  'all code is legacy code about five minutes after you write it.',
  '99 little bugs in the code, 99 little bugs...',
  'it works on localhost. ship it.',
] as const;

export type ModuleId = 'home' | 'work' | 'about' | 'resume';

export const MODULES: readonly { id: ModuleId; label: string }[] = [
  { id: 'home', label: 'HOME' },
  { id: 'work', label: 'WORK' },
  { id: 'about', label: 'ABOUT' },
  { id: 'resume', label: 'RESUME' },
];
