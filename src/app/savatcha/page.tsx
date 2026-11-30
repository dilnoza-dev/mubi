import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { ProductCard } from "@/components/ProductCard";
import { t } from "@/i18n/uz";
import { getPopular, getProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: t.cart.title, robots: { index: false } };

export default async function CartPage() {
  const [products, popular] = await Promise.all([getProducts(), getPopular(4)]);
  return (
    <div className="shell page">
      <h1 className="page-title">{t.cart.title}</h1>
      <CartView
        products={products}
        popular={
          <section className="section" aria-labelledby="h-pop2">
            <div className="sec-head"><h2 id="h-pop2">{t.cart.popular}</h2></div>
            <div className="grid-4">{popular.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          </section>
        }
      />
    </div>
  );
}
