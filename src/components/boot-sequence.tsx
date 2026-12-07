'use client';

import { useEffect, useState } from 'react';

import { BOOT_LINES } from '@/lib/content';

const SESSION_KEY = 'ryan-os-booted';

/** Plays once per visit (not replayed on module switches, since those don't remount this), then
 *  calls onDone so the shell can fade in. Skips straight to done on repeat visits within the same
 *  tab session and when the visitor prefers reduced motion. */
export default function BootSequence({ onDone }: { onDone: () => void }) {
  const [lines, setLines] = useState<string[]>([]);
  const [textVisible, setTextVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let already = false;
    try {
      already = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {}

    if (reduced || already) {
      onDone();
      return;
    }

    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {}

    const timers: number[] = [];
    BOOT_LINES.forEach((line, i) => {
      timers.push(
        window.setTimeout(() => {
          setLines((prev) => [...prev, line]);
        }, 220 + i * 260),
      );
    });
    timers.push(
      window.setTimeout(
        () => {
          // Fade the text out first, backdrop still fully opaque — then, once it's gone,
          // cut the whole overlay in one frame. A cross-fade here would show the ghosted
          // boot lines double-exposed over the shell underneath; a straight cut reads as
          // "boot complete" anyway and never overlaps the two.
          setTextVisible(false);
          timers.push(window.setTimeout(onDone, 300));
        },
        220 + BOOT_LINES.length * 260 + 260,
      ),
    );

    return () => timers.forEach((t) => window.clearTimeout(t));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center bg-abyss px-gutter font-mono text-[13px]"
      aria-hidden="true"
    >
      <div className="transition-opacity duration-300" style={{ opacity: textVisible ? 1 : 0 }}>
        {lines.map((line, i) => (
          <p key={i} className="text-dim">
            <span className="text-lume">&gt;</span> {line}
          </p>
        ))}
      </div>
    </div>
  );
}
