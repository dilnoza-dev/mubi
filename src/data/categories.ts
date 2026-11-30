import type { CategoryKey } from "@/lib/types";

export const CATEGORIES: { key: CategoryKey; name: string; image: string }[] = [
  { key: "ayollar", name: "Ayollar", image: "/img/w-sviter-apelsin.webp" },
  { key: "erkaklar", name: "Erkaklar", image: "/img/m-puxovik-qora.webp" },
  { key: "aksessuarlar", name: "Aksessuarlar", image: "/img/a-sumka-qizil.webp" },
];

export const CATEGORY_NAME: Record<CategoryKey, string> = {
  ayollar: "Ayollar",
  erkaklar: "Erkaklar",
  aksessuarlar: "Aksessuarlar",
};

export function isCategory(value: string): value is CategoryKey {
  return value in CATEGORY_NAME;
}
