import Image from "next/image";
import Link from "next/link";
import { CATEGORY_NAME } from "@/data/categories";
import { COLORS } from "@/data/colors";
import { t } from "@/i18n/uz";
import { isSoldOut } from "@/lib/stock";
import { discountPercent, formatSum } from "@/lib/format";
import type { ColorKey, Product } from "@/lib/types";

export function Price({ product }: { product: Pick<Product, "price" | "oldPrice"> }) {
  return product.oldPrice ? (
    <div className="price"><b className="sale">{formatSum(product.price)}</b><s>{formatSum(product.oldPrice)}</s></div>
  ) : (
    <div className="price"><b>{formatSum(product.price)}</b></div>
  );
}

export function ProductBadge({ product }: { product: Product }) {
  if (isSoldOut(product)) return <span className="badge badge-out">{t.card.soldOut}</span>;
  if (product.oldPrice) return <span className="badge">−{discountPercent(product)}%</span>;
  if (product.isNew) return <span className="badge badge-new">{t.card.newBadge}</span>;
  return null;
}

/**
 * Mahsulot kartochkasi. `preferColors` berilsa (rang filtri), shu rangdagi foto ko'rsatiladi
 * va havola o'sha rangni ochadi.
 */
export function ProductCard({ product, preferColors, priority }: { product: Product; preferColors?: ColorKey[]; priority?: boolean }) {
  const variant = (preferColors?.length && product.variants.find((v) => preferColors.includes(v.color))) || product.variants[0];
  const href = variant === product.variants[0] ? `/mahsulot/${product.slug}` : `/mahsulot/${product.slug}?rang=${variant.color}`;
  return (
    <Link className="card" href={href}>
      <div className="stage">
        <Image className="ph" src={variant.image} alt={`${product.name}, ${COLORS[variant.color].name.toLowerCase()} rang`} fill priority={priority}
          sizes="(max-width: 760px) 50vw, (max-width: 1240px) 25vw, 300px" />
        <ProductBadge product={product} />
      </div>
      <div className="card-body">
        <div className="card-name">{product.name}</div>
        <div className="card-sub">
          <span className="dots" aria-label={t.card.colors(product.variants.length)}>
            {product.variants.map((v) => (
              <i key={v.color} style={{ "--c": COLORS[v.color].hex } as React.CSSProperties} title={COLORS[v.color].name} />
            ))}
          </span>
          {CATEGORY_NAME[product.category]}
        </div>
        <Price product={product} />
      </div>
    </Link>
  );
}
