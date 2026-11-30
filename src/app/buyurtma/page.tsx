import type { Metadata } from "next";
import Link from "next/link";
import { CheckoutForm } from "@/components/CheckoutForm";
import { t } from "@/i18n/uz";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: t.checkout.title, robots: { index: false } };

export default async function CheckoutPage() {
  const products = await getProducts();
  return (
    <div className="shell page">
      <nav className="crumbs" aria-label={t.catalog.breadcrumbs}>
        <Link href="/savatcha">{t.cart.title}</Link><span aria-hidden="true">/</span><span>{t.checkout.title}</span>
      </nav>
      <h1 className="page-title">{t.checkout.title}</h1>
      <CheckoutForm products={products} />
    </div>
  );
}
