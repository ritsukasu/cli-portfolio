import { ABOUT, SOCIALS } from '@/lib/content';

export default function AboutModule() {
  return (
    <div className="px-gutter pt-2 pb-10">
      <p className="text-[13px] text-dim">
        <span className="text-lume">$</span> cat about.md
      </p>
      <div className="mt-4 max-w-[64ch] space-y-4 text-[14px] leading-[1.7] text-mute sm:text-[15px]">
        {ABOUT.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <p className="mt-10 text-[13px] text-dim">
        <span className="text-lume">$</span> cat contact.txt
      </p>
      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[14px] sm:text-[15px]">
        {SOCIALS.map((s) => (
          <a key={s.href} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="line-link text-ink hover:text-lume">
            {s.label}
          </a>
        ))}
      </p>
    </div>
  );
}
