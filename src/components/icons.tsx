type Dir = 'ne' | 's' | 'n';

const PATHS: Record<Dir, string> = {
  ne: 'M5 11 11 5M6 5h5v5',
  s: 'M8 3v10M4 9l4 4 4-4',
  n: 'M8 13V3M4 7l4-4 4 4',
};

export function Arrow({ dir, size = 14 }: { dir: Dir; size?: number }) {
  return (
    <svg
      data-dir={dir}
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[dir]} />
    </svg>
  );
}
