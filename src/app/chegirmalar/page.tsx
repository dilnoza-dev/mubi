import type { Metadata } from "next";
import { Catalog } from "@/components/Catalog";
import { t } from "@/i18n/uz";
import { getOnSale, getProducts } from "@/lib/catalog";
import { categoryCounts } from "@/lib/catalog-counts";

export const metadata: Metadata = {
  title: t.nav.sale,
  description: "Mubi chegirmalari: tanlangan kiyim va aksessuarlar arzonroq narxda.",
};

export default async function SalePage() {
  const [all, sale] = await Promise.all([getProducts(), getOnSale()]);
  return <Catalog title={t.nav.sale} crumb={t.nav.sale} products={sale} allCounts={categoryCounts(all)} category={null} presetSale />;
}
