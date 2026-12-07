'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { FEATURED, HOME_QUESTION, PROJECTS, STATEMENT } from '@/lib/content';

const COMMAND = 'whoami';

export default function HomeModule() {
  const featured = FEATURED.map((id) => PROJECTS.find((p) => p.id === id)!).filter((p) => p.image);
  const rest = PROJECTS.filter((p) => !FEATURED.includes(p.id as (typeof FEATURED)[number]));

  const [typed, setTyped] = useState('');
  const [typing, setTyping] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(COMMAND);
      setTyping(false);
      setRevealed(true);
      return;
    }

    let i = 0;
    let timer: number;
    const typeNext = () => {
      i += 1;
      setTyped(COMMAND.slice(0, i));
      if (i < COMMAND.length) {
        timer = window.setTimeout(typeNext, 80 + Math.random() * 80);
      } else {
        timer = window.setTimeout(() => {
          setTyping(false);
          setRevealed(true);
        }, 320);
      }
    };
    timer = window.setTimeout(typeNext, 350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="px-gutter pt-2 pb-10">
      <p className="text-[13px] text-dim">
        <span className="text-lume">$</span> {typed}
        {typing && <span aria-hidden="true" className="cursor" />}
      </p>

      <p
        style={{ opacity: revealed ? 1 : 0, transform: revealed ? 'none' : 'translateY(6px)' }}
        className="mt-4 max-w-[52ch] text-[clamp(1.05rem,2.1vw,1.5rem)] leading-[1.4] font-medium text-pretty text-ink italic transition-all duration-500 ease-out"
      >
        {HOME_QUESTION}
      </p>

      <p
        style={{ opacity: revealed ? 1 : 0, transform: revealed ? 'none' : 'translateY(6px)', transitionDelay: '100ms' }}
        className="mt-4 max-w-[64ch] text-[14px] leading-[1.7] text-mute transition-all duration-500 ease-out sm:text-[15px]"
      >
        {STATEMENT}
      </p>

      <div
        style={{ opacity: revealed ? 1 : 0, transform: revealed ? 'none' : 'translateY(6px)', transitionDelay: '200ms' }}
        className="mt-10 flex flex-col items-start justify-between gap-2 transition-all duration-500 ease-out sm:flex-row sm:items-baseline sm:gap-4"
      >
        <p className="text-[13px] text-dim">
          <span className="text-lume">$</span> ls ./featured
        </p>
        {rest.length > 0 && (
          <p className="text-[12px] text-dim sm:text-right">
            + {rest.map((p) => p.name).join(', ')} and more in{' '}
            <a href="#work" className="text-lume hover:underline">
              /work/
            </a>
          </p>
        )}
      </div>

      <ul
        style={{ opacity: revealed ? 1 : 0, transform: revealed ? 'none' : 'translateY(6px)', transitionDelay: '280ms' }}
        className="mt-5 grid grid-cols-1 gap-4 transition-all duration-500 ease-out sm:grid-cols-2"
      >
        {featured.map((project) => (
          <li key={project.id}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group frame relative block overflow-hidden rounded-[3px]"
            >
              <span className="relative block aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={project.image!.src}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top opacity-90 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </span>
              <span className="block border-t border-mute/15 px-4 py-3">
                <span className="text-[14px] text-lume">
                  {project.name.toUpperCase().replace(/\s+/g, '_')}.{project.ext}
                </span>
                <span className="mt-1 block text-[13px] leading-[1.5] text-mute">{project.statement}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
