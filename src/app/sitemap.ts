import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/data/categories";
import { getProducts } from "@/lib/catalog";
import { siteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const products = await getProducts();
  return [
    { url: `${base}/`, priority: 1 },
    { url: `${base}/katalog`, priority: 0.9 },
    { url: `${base}/chegirmalar`, priority: 0.8 },
    ...CATEGORIES.map((c) => ({ url: `${base}/katalog/${c.key}`, priority: 0.8 })),
    ...products.map((p) => ({ url: `${base}/mahsulot/${p.slug}`, priority: 0.7 })),
  ];
}
