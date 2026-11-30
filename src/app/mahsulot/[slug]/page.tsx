import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetail, ProductDetailWithParams } from "@/components/ProductDetail";
import { CATEGORY_NAME } from "@/data/categories";
import { t } from "@/i18n/uz";
import { getProductBySlug, getProducts, getRelated } from "@/lib/catalog";
import { discountPercent } from "@/lib/format";
import { careText, sizeChart } from "@/lib/product-info";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/mahsulot/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.description,
    openGraph: { title: p.name, description: p.description, images: [{ url: p.variants[0].image, width: 800, height: 1000 }] },
  };
}

export default async function ProductPage({ params }: PageProps<"/mahsulot/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelated(product, 4);
  const eyebrow = [CATEGORY_NAME[product.category], product.isNew ? "Yangi" : "", product.oldPrice ? `−${discountPercent(product)}%` : ""]
    .filter(Boolean).join(" · ");
  const detail = { product, care: careText(product), chart: sizeChart(product), eyebrow };

  return (
    <div className="shell page">
      <nav className="crumbs" aria-label={t.catalog.breadcrumbs}>
        <Link href="/">{t.catalog.home}</Link><span aria-hidden="true">/</span>
        <Link href={`/katalog/${product.category}`}>{CATEGORY_NAME[product.category]}</Link><span aria-hidden="true">/</span>
        <span>{product.name}</span>
      </nav>
      <Suspense fallback={<ProductDetail {...detail} initialColor={null} />}>
        <ProductDetailWithParams {...detail} />
      </Suspense>
      <section className="section" aria-labelledby="h-rel">
        <div className="sec-head"><h2 id="h-rel">{t.product.related}</h2><Link href={`/katalog/${product.category}`}>{t.product.relatedAll}</Link></div>
        <div className="grid-4">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    </div>
  );
}
