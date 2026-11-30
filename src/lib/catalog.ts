import { PRODUCTS } from "@/data/products";
import type { CategoryKey, Product } from "@/lib/types";

/*
 * Katalogga kirish nuqtasi. Sahifalar faqat shu funksiyalarni chaqiradi:
 * 2-bosqichda ichki qismi Supabase so'rovlariga almashtiriladi, sahifalar o'zgarmaydi.
 */

export const byPopularity = (a: Product, b: Product) => b.popularity - a.popularity || a.id - b.id;

export async function getProducts(): Promise<Product[]> {
  return PRODUCTS;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return PRODUCTS.find((p) => p.slug === slug);
}

export async function getProductsByCategory(category: CategoryKey): Promise<Product[]> {
  return PRODUCTS.filter((p) => p.category === category);
}

export async function getPopular(limit: number): Promise<Product[]> {
  return [...PRODUCTS].sort(byPopularity).slice(0, limit);
}

export async function getOnSale(limit?: number): Promise<Product[]> {
  const list = PRODUCTS.filter((p) => p.oldPrice).sort(byPopularity);
  return limit ? list.slice(0, limit) : list;
}

export async function getRelated(product: Product, limit: number): Promise<Product[]> {
  return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id)
    .sort(byPopularity)
    .slice(0, limit);
}
