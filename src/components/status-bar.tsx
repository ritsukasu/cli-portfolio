'use client';

import { useEffect, useState } from 'react';

import { STATUS } from '@/lib/content';

const LEFT = STATUS.slice(0, 3);
const RIGHT = STATUS.slice(3);

function formatUptime(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function StatusBar() {
  const [uptime, setUptime] = useState('00:00');

  useEffect(() => {
    const start = Date.now();
    const id = window.setInterval(() => setUptime(formatUptime(Date.now() - start)), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="px-gutter flex shrink-0 flex-col justify-between gap-1 py-4 text-[12px] leading-[1.7] sm:flex-row sm:text-[13px]">
      <dl>
        {LEFT.map((row) => (
          <div key={row.label} className="flex gap-2">
            <dt className="w-[76px] shrink-0 text-dim">{row.label}</dt>
            <dd className="text-mute">: {row.value}</dd>
          </div>
        ))}
        <div className="flex gap-2">
          <dt className="w-[76px] shrink-0 text-dim">UPTIME</dt>
          <dd className="text-mute">: {uptime}</dd>
        </div>
      </dl>
      <dl className="sm:text-right">
        {RIGHT.map((row) => (
          <div key={row.label} className="flex gap-2 sm:justify-end">
            <dt className="w-[76px] shrink-0 text-dim sm:w-auto">{row.label}</dt>
            <dd className="text-mute">
              :{' '}
              {row.label === 'CONTACT' ? (
                <a href={`mailto:${row.value}`} className="text-ink hover:text-lume">
                  {row.value}
                </a>
              ) : (
                <span className="text-ink">{row.value}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
