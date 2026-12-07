import { PROFILE, TOOLS } from '@/lib/content';

export default function ResumeModule() {
  return (
    <div className="px-gutter pt-2 pb-10">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[13px] text-dim">
          <span className="text-lume">$</span> cat resume.txt
        </p>
        <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className="line-link text-[13px] text-mute hover:text-lume">
          download ↗
        </a>
      </div>

      <p className="mt-7 border-b border-mute/15 pb-2 text-[12px] text-dim">// SKILLS</p>
      <dl className="mt-5 grid gap-x-12 gap-y-6 sm:grid-cols-3">
        {TOOLS.map((group) => (
          <div key={group.label}>
            <dt className="text-[12px] text-dim">// {group.label.toUpperCase()}</dt>
            <dd className="mt-2 text-[14px] leading-[1.7] text-mute">{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
