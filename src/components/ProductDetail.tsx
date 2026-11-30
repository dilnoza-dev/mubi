"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { COLORS } from "@/data/colors";
import { t } from "@/i18n/uz";
import { cart } from "@/lib/cart-store";
import { formatSum, sizeLabel } from "@/lib/format";
import type { SizeChart } from "@/lib/product-info";
import { SETTINGS } from "@/lib/settings";
import { variantStock } from "@/lib/stock";
import { showToast } from "@/lib/toast-store";
import type { Product } from "@/lib/types";
import { Icon } from "./Icons";
import { Price, ProductBadge } from "./ProductCard";

interface Props {
  product: Product;
  care: string;
  chart: SizeChart | null;
  eyebrow: string;
}

/** Katalogdan rang filtri bilan kelinganda (?rang=qora) o'sha rangni ochadi. */
export function ProductDetailWithParams(props: Props) {
  const params = useSearchParams();
  return <ProductDetail {...props} initialColor={params.get("rang")} />;
}

export function ProductDetail({ product: p, care, chart, eyebrow, initialColor }: Props & { initialColor: string | null }) {
  const single = p.sizes.length === 1 ? p.sizes[0] : null;
  const [colorIdx, setColorIdx] = useState(() => Math.max(0, p.variants.findIndex((v) => v.color === initialColor)));
  const [size, setSize] = useState<string | null>(single);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);

  const variant = p.variants[colorIdx];
  const colorName = COLORS[variant.color].name;
  const stock = size ? variantStock(p, variant.color, size) : null;
  const maxQty = Math.max(1, Math.min(SETTINGS.maxQtyPerLine, stock ?? SETTINGS.maxQtyPerLine));
  const soldOutSize = stock === 0;

  function pickColor(i: number) {
    setColorIdx(i);
    setQty(1);
  }

  function pickSize(s: string) {
    setSize(s);
    setSizeError(false);
    setQty((q) => Math.min(q, Math.max(1, variantStock(p, variant.color, s))));
  }

  function add() {
    if (!size) {
      setSizeError(true);
      document.querySelector<HTMLButtonElement>(".size-opts .chip:not(:disabled)")?.focus();
      return;
    }
    if (soldOutSize) return;
    cart.add({ productId: p.id, color: variant.color, size, qty }, stock ?? undefined);
    showToast(t.product.added(p.name));
  }

  return (
    <div className="pdp">
      <div className="pdp-media">
        <div className="stage pdp-stage">
          <Image className="ph" src={variant.image} alt={`${p.name}, ${colorName.toLowerCase()} rang`} fill priority
            sizes="(max-width: 860px) 100vw, 640px" />
          <ProductBadge product={p} />
        </div>
        {p.variants.length > 1 && (
          <div className="thumbs" role="group" aria-label={t.product.photosByColor}>
            {p.variants.map((v, i) => (
              <button key={v.color} type="button" className="thumb" aria-pressed={i === colorIdx} aria-label={t.product.photoOf(COLORS[v.color].name)} onClick={() => pickColor(i)}>
                <Image className="ph" src={v.image} alt="" fill sizes="68px" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="pdp-info">
        <div className="pdp-title">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{p.name}</h1>
          <p className="muted small">{t.product.sku(p.id)}</p>
        </div>
        <Price product={p} />
        <p className="pdp-desc">{p.description}</p>

        <div className="opt">
          <div className="opt-head">{t.product.color}: <b>{colorName}</b></div>
          <div className="color-opts">
            {p.variants.map((v, i) => (
              <button key={v.color} type="button" className="color-opt" aria-pressed={i === colorIdx} aria-label={COLORS[v.color].name} title={COLORS[v.color].name} onClick={() => pickColor(i)}>
                <span style={{ "--c": COLORS[v.color].hex } as React.CSSProperties} />
              </button>
            ))}
          </div>
        </div>

        <div className="opt">
          <div className="opt-head">
            {t.product.size}: <b>{size ? sizeLabel(p, size) : t.product.sizeNone}</b>
            {stock !== null && stock > 0 && stock <= 3 && <span className="stock-low"> · {t.product.left(stock)}</span>}
          </div>
          <div className="chips size-opts">
            {p.sizes.map((s) => {
              const out = variantStock(p, variant.color, s) === 0;
              return (
                <button key={s} type="button" className="chip" aria-pressed={size === s} disabled={out}
                  title={out ? t.product.soldOut : undefined} onClick={() => pickSize(s)}>
                  {sizeLabel(p, s)}
                </button>
              );
            })}
          </div>
          {sizeError && <p className="field-error" role="alert">{t.product.sizeRequired}</p>}
        </div>

        <div className="buy-row">
          <div className="stepper" role="group" aria-label={t.product.qty}>
            <button type="button" aria-label={t.product.less} disabled={qty <= 1} onClick={() => setQty(qty - 1)}>−</button>
            <output aria-live="polite">{qty}</output>
            <button type="button" aria-label={t.product.more} disabled={qty >= maxQty} onClick={() => setQty(qty + 1)}>+</button>
          </div>
          <button type="button" className="btn btn-primary" disabled={soldOutSize} onClick={add}>
            {soldOutSize ? t.product.addSoldOut : t.product.add}
          </button>
        </div>

        <ul className="perk-list">
          <li><Icon name="truck" /><span>{t.product.courier(formatSum(SETTINGS.deliveryFee))}</span></li>
          <li><Icon name="store" /><span>{t.product.pickup}</span></li>
          <li><Icon name="back" /><span>{t.product.returns(SETTINGS.returnDays)}</span></li>
        </ul>

        <details open>
          <summary>{t.product.composition}</summary>
          <p><b>{t.product.material}</b> {p.material}</p>
          <p><b>{t.product.care}</b> {care}</p>
        </details>

        {chart && (
          <details>
            <summary>{t.product.sizeChart}</summary>
            <div className="table-wrap">
              <table>
                <thead><tr>{chart.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>
                  {chart.rows.map((r) => (
                    <tr key={r[0]} className={r[0] === size ? "hl" : undefined}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>{t.product.sizeChartNote}</p>
          </details>
        )}
      </div>
    </div>
  );
}
