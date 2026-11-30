import type { CategoryKey, Product } from "@/lib/types";

export function categoryCounts(products: Product[]): { all: number } & Record<CategoryKey, number> {
  const count = (k: CategoryKey) => products.filter((p) => p.category === k).length;
  return { all: products.length, ayollar: count("ayollar"), erkaklar: count("erkaklar"), aksessuarlar: count("aksessuarlar") };
}
