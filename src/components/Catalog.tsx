import Link from "next/link";
import { Suspense } from "react";
import { t } from "@/i18n/uz";
import type { CategoryKey, Product } from "@/lib/types";
import { CatalogView, CatalogWithParams } from "./CatalogView";

export interface CatalogProps {
  title: string;
  crumb: string;
  products: Product[];
  allCounts: { all: number } & Record<CategoryKey, number>;
  category: CategoryKey | null;
  presetSale?: boolean;
}

/**
 * Katalog sahifasi. Mahsulotlar ro'yxati serverda tayyorlanadi (qidiruv tizimlari uchun),
 * filtrlar esa URL parametrlari orqali brauzerda ishlaydi.
 */
export function Catalog(props: CatalogProps) {
  return (
    <div className="shell page">
      <nav className="crumbs" aria-label={t.catalog.breadcrumbs}>
        <Link href="/">{t.catalog.home}</Link><span aria-hidden="true">/</span><span>{props.crumb}</span>
      </nav>
      <Suspense fallback={<CatalogView {...props} params={null} />}>
        <CatalogWithParams {...props} />
      </Suspense>
    </div>
  );
}
