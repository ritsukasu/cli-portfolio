'use client';

import { useEffect, useRef, useState } from 'react';

import AboutModule from '@/components/modules/about';
import HomeModule from '@/components/modules/home';
import ResumeModule from '@/components/modules/resume';
import WorkModule from '@/components/modules/work';
import BootSequence from '@/components/boot-sequence';
import StatusBar from '@/components/status-bar';
import { FORTUNES, MODULES, type ModuleId, PROFILE, PROJECTS } from '@/lib/content';

const MODULE_COMPONENTS: Record<ModuleId, React.ComponentType> = {
  home: HomeModule,
  work: WorkModule,
  about: AboutModule,
  resume: ResumeModule,
};

/** Shortcut names a visitor can type to jump straight to a project — the project's id, its id
 *  with no dashes, and the first word of its display name, all lowercased. */
function buildShortcuts() {
  const map = new Map<string, (typeof PROJECTS)[number]>();
  for (const project of PROJECTS) {
    map.set(project.id, project);
    map.set(project.id.replace(/-/g, ''), project);
    map.set(project.name.split(' ')[0].toLowerCase(), project);
  }
  return map;
}
const SHORTCUTS = buildShortcuts();

const HELP_LINES = [
  'available commands:',
  '  ls [dir]        // list projects (also: ls -la /work/)',
  '  cd <dir>        // home, work, about, resume, ..',
  '  open <name>     // jump to a module or a project shortcut',
  '  pwd             // where am I',
  '  email           // copy email',
  '  clear           // clear this response',
  '  ?               // ???',
];

function isModuleId(value: string): value is ModuleId {
  return MODULES.some((m) => m.id === value);
}

export default function TerminalShell() {
  const [module, setModule] = useState<ModuleId>('home');
  const [selected, setSelected] = useState(0);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<string[] | null>(null);
  const [booted, setBooted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const go = (id: ModuleId) => {
    setModule(id);
    setSelected(MODULES.findIndex((m) => m.id === id));
    window.location.hash = id;
  };

  useEffect(() => {
    const syncFromHash = () => {
      const fromHash = window.location.hash.replace('#', '');
      if (isModuleId(fromHash)) {
        setModule(fromHash);
        setSelected(MODULES.findIndex((m) => m.id === fromHash));
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected((i) => (i - 1 + MODULES.length) % MODULES.length);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected((i) => (i + 1) % MODULES.length);
      } else if (e.key === 'Enter' && document.activeElement !== inputRef.current) {
        go(MODULES[selected].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const run = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const [cmd, ...rest] = trimmed.toLowerCase().split(/\s+/);
    const arg = rest.join(' ');

    if (cmd === 'help') {
      setOutput(HELP_LINES);
    } else if (cmd === '?') {
      setOutput([FORTUNES[Math.floor(Math.random() * FORTUNES.length)]]);
    } else if (cmd === 'clear') {
      setOutput(null);
    } else if (cmd === 'pwd') {
      setOutput([module === 'home' ? '~' : `/${module}/`]);
    } else if (cmd === 'ls') {
      setOutput(PROJECTS.map((p) => `${p.folder}${p.name.toUpperCase().replace(/\s+/g, '_')}.${p.ext}`));
    } else if (cmd === 'email') {
      navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
      setOutput([`copied ${PROFILE.email}`]);
    } else if (cmd === 'cd' || cmd === 'open' || cmd === 'cat') {
      const target = (arg || rest[0] || '').replace(/^\.?\/?|\/$/g, '');
      if (target === '..' || target === '~' || target === '') {
        go('home');
        setOutput(null);
      } else if (isModuleId(target)) {
        go(target);
        setOutput(null);
      } else if (SHORTCUTS.has(target)) {
        const project = SHORTCUTS.get(target)!;
        window.open(project.url, '_blank', 'noopener,noreferrer');
        setOutput([`opening ${project.name}...`]);
      } else {
        setOutput([`no such file or module: ${target} -- try: help`]);
      }
    } else if (isModuleId(cmd)) {
      go(cmd);
      setOutput(null);
    } else if (SHORTCUTS.has(cmd)) {
      const project = SHORTCUTS.get(cmd)!;
      window.open(project.url, '_blank', 'noopener,noreferrer');
      setOutput([`opening ${project.name}...`]);
    } else {
      setOutput([`command not found: ${cmd} -- try: help`]);
    }
  };

  const Content = MODULE_COMPONENTS[module];

  return (
    <div className="flex h-dvh min-h-dvh flex-col overflow-hidden font-mono">
      {!booted && <BootSequence onDone={() => setBooted(true)} />}
      {/* One shell on every breakpoint: a top status bar, a scrolling content pane, and a
       *  bottom command console + module dock — no side rail. */}
      <StatusBar />

      <div className="min-h-0 flex-1 overflow-y-auto border-t border-mute/10">
        <Content />
      </div>

      <div className="shrink-0 border-t border-mute/10">
        <form
          className="px-gutter flex items-center gap-2 py-3 text-[13px]"
          onSubmit={(e) => {
            e.preventDefault();
            run(input);
            setInput('');
          }}
        >
          <label htmlFor="cmd" className="whitespace-nowrap text-mute">
            {PROFILE.name.split(' ')[0].toLowerCase()}@portfolio:~$
          </label>
          <input
            id="cmd"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type a command (try: help)"
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-ink placeholder:text-dim focus:outline-none"
          />
        </form>

        {output && (
          <div className="px-gutter max-h-[30vh] overflow-y-auto pb-3 text-[13px] leading-[1.7] text-mute">
            {output.map((line, i) => (
              <p key={i} className="whitespace-pre-wrap">
                {line}
              </p>
            ))}
          </div>
        )}

        <div className="px-gutter flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-mute/10 py-3 text-[12px]">
          <nav aria-label="Modules" className="flex flex-wrap gap-x-5 gap-y-1">
            {MODULES.map((m, i) => (
              <button
                key={m.id}
                type="button"
                onClick={() => go(m.id)}
                className={`transition-colors duration-150 ${
                  m.id === module ? 'text-lume' : i === selected ? 'text-ink' : 'text-dim hover:text-mute'
                }`}
              >
                {i === selected ? '> ' : '  '}
                {String(i + 1).padStart(2, '0')}._{m.label}
              </button>
            ))}
          </nav>
          <p className="text-dim">select module [↑↓ + enter or click]</p>
        </div>
      </div>
    </div>
  );
}
