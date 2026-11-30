"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { t } from "@/i18n/uz";

const LINKS = [
  { href: "/katalog/ayollar", label: t.nav.women, key: "ayollar" },
  { href: "/katalog/erkaklar", label: t.nav.men, key: "erkaklar" },
  { href: "/katalog/aksessuarlar", label: t.nav.accessories, key: "aksessuarlar" },
  { href: "/chegirmalar", label: t.nav.sale, key: "chegirmalar", sale: true },
];

function NavList({ active }: { active?: string }) {
  return (
    <nav className="main-nav" aria-label={t.nav.sections}>
      {LINKS.map((l) => (
        <Link key={l.key} href={l.href} className={l.sale ? "nav-sale" : undefined} aria-current={active === l.href ? "page" : undefined}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}

function ActiveNav() {
  const pathname = usePathname();
  const active = LINKS.find((l) => pathname === l.href || pathname.startsWith(l.href + "/"))?.href;
  return <NavList active={active} />;
}

/** `static` — Suspense fallback uchun: faol bo'lim belgisisiz. */
export function NavLinks({ static: isStatic }: { static?: boolean }) {
  return isStatic ? <NavList /> : <ActiveNav />;
}
