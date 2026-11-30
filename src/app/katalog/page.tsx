import type { Metadata } from "next";
import { Catalog } from "@/components/Catalog";
import { t } from "@/i18n/uz";
import { getProducts } from "@/lib/catalog";
import { categoryCounts } from "@/lib/catalog-counts";

export const metadata: Metadata = {
  title: t.catalog.all,
  description: "Mubi katalogi: ayollar va erkaklar kiyimi, krossovkalar va aksessuarlar.",
};

export default async function CatalogPage() {
  const products = await getProducts();
  return <Catalog title={t.catalog.all} crumb={t.catalog.catalog} products={products} allCounts={categoryCounts(products)} category={null} />;
}
