"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { t } from "@/i18n/uz";
import { Icon } from "./Icons";

const isCatalogPath = (p: string) => p === "/katalog" || p.startsWith("/katalog/") || p === "/chegirmalar";

export function SearchBoxFallback() {
  return (
    <form className="search" role="search" action="/katalog">
      <Icon name="search" />
      <label htmlFor="q" className="sr-only">{t.header.search}</label>
      <input id="q" name="q" type="search" placeholder={t.header.searchPlaceholder} autoComplete="off" />
    </form>
  );
}

/**
 * Katalog sahifalarida yozilgan so'z darhol natijalarni filtrlaydi (URL ?q=),
 * boshqa sahifalarda Enter bosilganda katalogga o'tadi.
 */
export function SearchBox() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const urlQ = isCatalogPath(pathname) ? params.get("q") ?? "" : "";
  const [value, setValue] = useState(urlQ);
  const [syncedQ, setSyncedQ] = useState(urlQ);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // URL'dagi qidiruv tashqaridan o'zgarsa (masalan, "qidiruvni tozalash"), maydonni yangilaymiz.
  if (urlQ !== syncedQ) {
    setSyncedQ(urlQ);
    setValue(urlQ);
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  function navigate(q: string, mode: "replace" | "push") {
    const onCatalog = isCatalogPath(window.location.pathname);
    const sp = new URLSearchParams(onCatalog ? window.location.search : "");
    if (q.trim()) sp.set("q", q.trim());
    else sp.delete("q");
    const qs = sp.toString();
    const target = (onCatalog ? window.location.pathname : "/katalog") + (qs ? `?${qs}` : "");
    if (mode === "replace" && onCatalog) router.replace(target, { scroll: false });
    else router.push(target);
  }

  return (
    <form className="search" role="search" action="/katalog"
      onSubmit={(e) => { e.preventDefault(); clearTimeout(timer.current); navigate(value, "push"); (document.activeElement as HTMLElement | null)?.blur(); }}>
      <Icon name="search" />
      <label htmlFor="q" className="sr-only">{t.header.search}</label>
      <input id="q" name="q" type="search" placeholder={t.header.searchPlaceholder} autoComplete="off" value={value}
        onChange={(e) => {
          const q = e.target.value;
          setValue(q);
          clearTimeout(timer.current);
          if (isCatalogPath(window.location.pathname)) timer.current = setTimeout(() => navigate(q, "replace"), 250);
        }} />
    </form>
  );
}
