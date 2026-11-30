import Link from "next/link";
import { Suspense } from "react";
import { t } from "@/i18n/uz";
import { CartLink } from "./CartLink";
import { NavLinks } from "./NavLinks";
import { SearchBox, SearchBoxFallback } from "./SearchBox";

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-in">
        <Link className="logo" href="/" aria-label={t.header.home}>MUBI</Link>
        {/* usePathname / useSearchParams — Suspense ichida, sahifa statik qolishi uchun */}
        <Suspense fallback={<NavLinks static />}>
          <NavLinks />
        </Suspense>
        <Suspense fallback={<SearchBoxFallback />}>
          <SearchBox />
        </Suspense>
        <CartLink />
      </div>
    </header>
  );
}
