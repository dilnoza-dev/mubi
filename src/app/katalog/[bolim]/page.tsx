import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Catalog } from "@/components/Catalog";
import { CATEGORIES, CATEGORY_NAME, isCategory } from "@/data/categories";
import { getProducts } from "@/lib/catalog";
import { categoryCounts } from "@/lib/catalog-counts";

// Noma'lum bo'lim (masalan /katalog/xyz) sahifa ichida notFound() bilan 404 qaytaradi.
export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ bolim: c.key }));
}

export async function generateMetadata({ params }: PageProps<"/katalog/[bolim]">): Promise<Metadata> {
  const { bolim } = await params;
  if (!isCategory(bolim)) return {};
  return { title: CATEGORY_NAME[bolim], description: `Mubi: ${CATEGORY_NAME[bolim].toLowerCase()} bo’limi — kiyim, poyabzal va aksessuarlar.` };
}

export default async function CategoryPage({ params }: PageProps<"/katalog/[bolim]">) {
  const { bolim } = await params;
  if (!isCategory(bolim)) notFound();
  const all = await getProducts();
  const products = all.filter((p) => p.category === bolim);
  return <Catalog title={CATEGORY_NAME[bolim]} crumb={CATEGORY_NAME[bolim]} products={products} allCounts={categoryCounts(all)} category={bolim} />;
}
