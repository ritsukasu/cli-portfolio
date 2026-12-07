import Image from 'next/image';

import { Arrow } from '@/components/icons';
import { FOLDERS, PROJECTS } from '@/lib/content';

const FOLDER_ORDER = Array.from(new Set(PROJECTS.map((p) => p.folder)));

export default function WorkModule() {
  return (
    <div id="work" className="px-gutter pt-2 pb-10">
      <p className="text-[13px] text-dim">
        <span className="text-lume">$</span> ls -la /work/
      </p>

      <div className="mt-6 hidden grid-cols-[1.1fr_2.4fr_1.2fr_auto] gap-6 border-b border-mute/15 pb-2 text-[11px] text-dim md:grid">
        <span>NAME</span>
        <span>DESCRIPTION</span>
        <span>STACK</span>
        <span />
      </div>

      {FOLDER_ORDER.map((folder) => (
        <div key={folder} className="mt-7">
          <p className="pb-3 text-[13px]">
            <span className="text-lume">{folder}</span> <span className="text-dim">-- {FOLDERS[folder]}</span>
          </p>
          <ul>
            {PROJECTS.filter((p) => p.folder === folder).map((project) => (
              <li
                key={project.id}
                id={project.id}
                className="file-row group relative grid scroll-mt-24 grid-cols-1 gap-3 border-t border-mute/10 py-4 pl-4 first:border-t-0 md:grid-cols-[1.1fr_2.4fr_1.2fr_auto] md:items-center md:gap-6"
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] text-ink transition-colors duration-200 hover:text-lume"
                >
                  {project.name.toUpperCase().replace(/\s+/g, '_')}
                  <span className="text-lume">.{project.ext}</span>
                  <Arrow dir="ne" size={11} />
                </a>
                <p className="max-w-[46ch] text-[13px] leading-[1.6] text-mute">{project.statement}</p>
                <p className="text-[12px] text-dim">{project.stack.join(', ')}</p>
                {project.image ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="frame relative hidden h-14 w-24 shrink-0 overflow-hidden rounded-[3px] md:block"
                  >
                    <Image src={project.image.src} alt="" fill sizes="96px" className="object-cover object-top opacity-80" />
                  </a>
                ) : (
                  <span className="hidden md:block" aria-hidden="true" />
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
