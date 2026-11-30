"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { CATEGORIES } from "@/data/categories";
import { COLOR_ORDER, COLORS } from "@/data/colors";
import { t } from "@/i18n/uz";
import {
  activeFilterCount, applyFilters, EMPTY_FILTERS, type Filters, filtersToQuery, parseFilters,
  PRICE_OPTIONS, SIZE_ORDER, SORT_OPTIONS,
} from "@/lib/filters";
import type { ColorKey } from "@/lib/types";
import type { CatalogProps } from "./Catalog";
import { Icon } from "./Icons";
import { ProductCard } from "./ProductCard";

export function CatalogWithParams(props: CatalogProps) {
  const params = useSearchParams();
  return <CatalogView {...props} params={params} />;
}

/** `params === null` — server/prerender holati: filtrlarsiz to'liq ro'yxat. */
export function CatalogView({ title, products, allCounts, category, presetSale, params }: CatalogProps & { params: URLSearchParams | null }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const urlFilters = parseFilters(params);
  const filters: Filters = presetSale ? { ...urlFilters, sale: true } : urlFilters;
  const list = applyFilters(products, filters);

  const sizes = SIZE_ORDER.filter((s) => products.some((p) => p.sizes.includes(s)));
  const colors = COLOR_ORDER.filter((c) => products.some((p) => p.variants.some((v) => v.color === c)));
  const activeCount = activeFilterCount(filters, presetSale);

  function update(next: Partial<Filters>) {
    const merged = { ...filters, ...next };
    if (presetSale && merged.sale === false) {
      router.push("/katalog" + filtersToQuery({ ...merged, sale: false }));
      return;
    }
    router.replace(pathname + filtersToQuery(presetSale ? { ...merged, sale: false } : merged), { scroll: false });
  }
  const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  return (
    <>
      <div className="cat-head">
        <div>
          <h1>{title}</h1>
          <p className="muted">
            {t.catalog.count(list.length)}
            {filters.q && (
              <> · {t.catalog.searchFor(filters.q)} · <button type="button" className="btn-link" onClick={() => update({ q: "" })}>{t.catalog.clearSearch}</button></>
            )}
          </p>
        </div>
        <div className="cat-tools">
          <button type="button" className="btn btn-ghost btn-sm filter-toggle" aria-controls="filters" aria-expanded={open} onClick={() => setOpen(!open)}>
            <Icon name="filter" />{activeCount ? t.catalog.filtersN(activeCount) : t.catalog.filters}
          </button>
          <label htmlFor="sort" className="sr-only">{t.catalog.sort}</label>
          <select id="sort" value={filters.sort} onChange={(e) => update({ sort: e.target.value as Filters["sort"] })}>
            {SORT_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      </div>

      <div className="catalog">
        <aside id="filters" className={`filters${open ? " open" : ""}`} aria-label={t.catalog.filters}>
          <div className="f-group">
            <h3>{t.catalog.section}</h3>
            <ul className="f-cats">
              <li><Link href={presetSale ? "/chegirmalar" : "/katalog"} className={category ? undefined : "on"}>{t.catalog.everything} <span>{allCounts.all}</span></Link></li>
              {CATEGORIES.map((c) => (
                <li key={c.key}>
                  <Link href={`/katalog/${c.key}`} className={category === c.key ? "on" : undefined}>{c.name} <span>{allCounts[c.key]}</span></Link>
                </li>
              ))}
            </ul>
          </div>

          <fieldset className="f-group">
            <legend className="f-legend">{t.catalog.price}</legend>
            {PRICE_OPTIONS.map(([v, l]) => (
              <label key={v} className="f-radio">
                <input type="radio" name="price" value={v} checked={filters.price === v} onChange={() => update({ price: v })} /> {l}
              </label>
            ))}
          </fieldset>

          {sizes.length > 0 && (
            <div className="f-group">
              <h3>{t.catalog.size}</h3>
              <div className="chips">
                {sizes.map((s) => (
                  <button key={s} type="button" className="chip" aria-pressed={filters.sizes.includes(s)} onClick={() => update({ sizes: toggle(filters.sizes, s) })}>{s}</button>
                ))}
              </div>
            </div>
          )}

          <div className="f-group">
            <h3>{t.catalog.color}</h3>
            <div className="swatch-list">
              {colors.map((c) => (
                <button key={c} type="button" className="swatch" aria-pressed={filters.colors.includes(c)} onClick={() => update({ colors: toggle<ColorKey>(filters.colors, c) })}>
                  <span style={{ "--c": COLORS[c].hex } as React.CSSProperties} />{COLORS[c].name}
                </button>
              ))}
            </div>
          </div>

          <div className="f-group">
            <label className="f-check">
              <input type="checkbox" checked={filters.sale} onChange={(e) => update({ sale: e.target.checked })} /> {t.catalog.saleOnly}
            </label>
            <button type="button" className="btn-link f-clear" onClick={() => update({ ...EMPTY_FILTERS, sort: filters.sort })}>{t.catalog.clear}</button>
          </div>
        </aside>

        <section aria-label={t.catalog.products}>
          {list.length ? (
            <div className="grid">
              {list.map((p, i) => <ProductCard key={p.id} product={p} preferColors={filters.colors} priority={i < 4} />)}
            </div>
          ) : (
            <div className="empty">
              <p className="empty-title">{t.catalog.emptyTitle}</p>
              <p className="muted">{t.catalog.emptyText}</p>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => update({ ...EMPTY_FILTERS, sort: filters.sort })}>{t.catalog.clear}</button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
