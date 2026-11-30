"use client";

import Image from "next/image";
import Link from "next/link";
import { COLORS } from "@/data/colors";
import { t } from "@/i18n/uz";
import { cart, lineKey, useCart } from "@/lib/cart-store";
import { formatSum, sizeLabel } from "@/lib/format";
import { SETTINGS } from "@/lib/settings";
import { variantStock } from "@/lib/stock";
import type { CartItem, Product } from "@/lib/types";
import { useHydrated } from "@/lib/use-hydrated";

export interface ResolvedLine {
  item: CartItem;
  key: string;
  product?: Product;
  stock: number;
  problem: "missing" | "soldout" | "limited" | null;
}

/** Savatchadagi qatorlarni katalog bilan bog'laydi va qoldiqni tekshiradi. */
export function resolveCart(items: CartItem[], products: Product[]): ResolvedLine[] {
  return items.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    const known = product && product.variants.some((v) => v.color === item.color) && product.sizes.includes(item.size);
    const stock = product && known ? variantStock(product, item.color, item.size) : 0;
    const problem = !product || !known ? "missing" : stock === 0 ? "soldout" : item.qty > stock ? "limited" : null;
    return { item, key: lineKey(item), product: known ? product : undefined, stock, problem };
  });
}

export function CartView({ products, popular }: { products: Product[]; popular: React.ReactNode }) {
  const hydrated = useHydrated();
  const items = useCart();

  if (!hydrated) return <p className="muted loading">…</p>;

  if (!items.length) {
    return (
      <>
        <div className="empty">
          <p className="empty-title">{t.cart.emptyTitle}</p>
          <p className="muted">{t.cart.emptyText}</p>
          <Link className="btn btn-primary" href="/katalog">{t.cart.toCatalog}</Link>
        </div>
        {popular}
      </>
    );
  }

  const lines = resolveCart(items, products);
  const valid = lines.filter((l) => l.product && l.problem !== "missing" && l.problem !== "soldout");
  const qtyOf = (l: ResolvedLine) => Math.min(l.item.qty, l.stock);
  const count = valid.reduce((s, l) => s + qtyOf(l), 0);
  const subtotal = valid.reduce((s, l) => s + l.product!.price * qtyOf(l), 0);
  const saved = valid.reduce((s, l) => s + (l.product!.oldPrice ? (l.product!.oldPrice - l.product!.price) * qtyOf(l) : 0), 0);
  const blocked = lines.some((l) => l.problem === "missing" || l.problem === "soldout");

  return (
    <div className="cart-layout">
      <ul className="cart-list">
        {lines.map((l) => {
          const p = l.product;
          const v = p?.variants.find((x) => x.color === l.item.color);
          return (
            <li key={l.key} className="cart-line">
              {p && v ? (
                <Link className="stage cart-thumb" href={`/mahsulot/${p.slug}?rang=${v.color}`}>
                  <Image className="ph" src={v.image} alt={`${p.name}, ${COLORS[v.color].name.toLowerCase()} rang`} fill sizes="96px" />
                </Link>
              ) : <div className="stage cart-thumb" />}
              <div className="cart-info">
                {p ? <Link className="cart-name" href={`/mahsulot/${p.slug}`}>{p.name}</Link> : <span className="cart-name">—</span>}
                {p && <div className="muted small">{t.cart.colorSize(COLORS[l.item.color].name, sizeLabel(p, l.item.size))}</div>}
                {p && <div className="muted small">{t.cart.perItem(formatSum(p.price))}</div>}
                {l.problem === "missing" && <p className="field-error">{t.cart.unavailable}</p>}
                {l.problem === "soldout" && <p className="field-error">{t.cart.soldOut}</p>}
                {l.problem === "limited" && <p className="stock-low small">{t.cart.limited(l.stock)}</p>}
                <div className="cart-actions">
                  {p && l.problem !== "soldout" && (
                    <div className="stepper sm" role="group" aria-label={t.product.qty}>
                      <button type="button" aria-label={t.product.less} disabled={qtyOf(l) <= 1} onClick={() => cart.setQty(l.key, qtyOf(l) - 1)}>−</button>
                      <output>{qtyOf(l)}</output>
                      <button type="button" aria-label={t.product.more} disabled={qtyOf(l) >= Math.min(l.stock, SETTINGS.maxQtyPerLine)} onClick={() => cart.setQty(l.key, qtyOf(l) + 1)}>+</button>
                    </div>
                  )}
                  <button type="button" className="btn-link" onClick={() => cart.remove(l.key)}>{t.cart.remove}</button>
                </div>
              </div>
              {p && l.problem !== "soldout" && <b className="cart-sum">{formatSum(p.price * qtyOf(l))}</b>}
            </li>
          );
        })}
      </ul>
      <aside className="summary" aria-labelledby="h-sum">
        <h2 id="h-sum">{t.cart.summary}</h2>
        <dl>
          <div><dt>{t.cart.items(count)}</dt><dd>{formatSum(subtotal)}</dd></div>
          <div><dt>{t.cart.delivery}</dt><dd>{t.cart.deliveryNext}</dd></div>
        </dl>
        <div className="total"><span>{t.cart.total}</span><b>{formatSum(subtotal)}</b></div>
        {saved > 0 && <p className="saved">{t.cart.saved(formatSum(saved))}</p>}
        <p className="hint">{t.cart.hint(formatSum(SETTINGS.deliveryFee))}</p>
        {blocked ? (
          <p className="field-error">{t.cart.fixFirst}</p>
        ) : (
          <Link className="btn btn-primary btn-block" href="/buyurtma">{t.cart.checkout}</Link>
        )}
        <Link className="btn-link" href="/katalog">{t.cart.continue}</Link>
      </aside>
    </div>
  );
}
