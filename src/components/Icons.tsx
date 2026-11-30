const PATHS = {
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
  bag: <path d="M5.5 8h13l-1 12.5h-11zM9 8V6.5a3 3 0 0 1 6 0V8" />,
  truck: <><path d="M3 6.5h11v9.5H3zM14 10h3.6l3.4 3.4V16h-7z" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17.5" cy="17.5" r="1.8" /></>,
  store: <path d="M4 10.5V20h16v-9.5M3.2 10.5 5 4h14l1.8 6.5zM9.5 20v-5h5v5" />,
  back: <path d="M9 4 4 9l5 5M4 9h10.5a5.5 5.5 0 0 1 0 11H10" />,
  cash: <><rect x="3" y="6.5" width="18" height="11" rx="1.5" /><circle cx="12" cy="12" r="2.5" /><path d="M6.5 9.5v5M17.5 9.5v5" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  filter: <path d="M4 7h16M7 12h10M10 17h4" />,
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "ico" }: { name: IconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
