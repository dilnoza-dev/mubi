import { CATEGORY_NAME } from "@/data/categories";
import { COLORS } from "@/data/colors";
import { normalize } from "@/lib/format";
import type { ColorKey, Product, ProductType } from "@/lib/types";

/*
 * Katalog filtrlari URL'da saqlanadi (?q=&narx=&olcham=&rang=&chegirma=1&saralash=),
 * shuning uchun filtrlangan sahifani ulashish va orqaga qaytish ishlaydi.
 */

export type PriceRange = "all" | "lt200" | "200-500" | "gt500";
export type SortKey = "pop" | "cheap" | "exp" | "new";

export interface Filters {
  q: string;
  price: PriceRange;
  sizes: string[];
  colors: ColorKey[];
  sale: boolean;
  sort: SortKey;
}

export const EMPTY_FILTERS: Filters = { q: "", price: "all", sizes: [], colors: [], sale: false, sort: "pop" };

export const PRICE_OPTIONS: [PriceRange, string][] = [
  ["all", "Hammasi"],
  ["lt200", "200 000 so’mgacha"],
  ["200-500", "200 000 – 500 000 so’m"],
  ["gt500", "500 000 so’mdan yuqori"],
];

export const SORT_OPTIONS: [SortKey, string][] = [
  ["pop", "Ommabop"],
  ["cheap", "Avval arzonlari"],
  ["exp", "Avval qimmatlari"],
  ["new", "Avval yangilari"],
];

export const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "36", "37", "38", "39", "40", "41", "42", "43", "44"];

const TYPE_WORDS: Record<ProductType, string> = {
  dress: "ko’ylak", skirt: "yubka", sweater: "sviter trikotaj", coat: "palto trench parka puxovik ustki kiyim",
  shirt: "ko’ylak", pants: "shim", tshirt: "futbolka", jacket: "kurtka bomber ustki kiyim", blazer: "pidjak kostyum",
  hoodie: "xudi kofta", sweatshirt: "svitshot kofta", sneakers: "krossovka poyabzal oyoq kiyim", bag: "sumka",
  backpack: "ryukzak sumka", cap: "kepka beysbolka bosh kiyim", belt: "kamar", watch: "soat",
  sunglasses: "ko’zoynak", wallet: "hamyon",
};

const PRICE_KEYS = PRICE_OPTIONS.map(([k]) => k);
const SORT_KEYS = SORT_OPTIONS.map(([k]) => k);

export function parseFilters(sp: URLSearchParams | null): Filters {
  if (!sp) return EMPTY_FILTERS;
  const price = sp.get("narx") as PriceRange;
  const sort = sp.get("saralash") as SortKey;
  return {
    q: sp.get("q") ?? "",
    price: PRICE_KEYS.includes(price) ? price : "all",
    sizes: (sp.get("olcham") ?? "").split(",").filter((s) => SIZE_ORDER.includes(s)),
    colors: (sp.get("rang") ?? "").split(",").filter((c): c is ColorKey => c in COLORS),
    sale: sp.get("chegirma") === "1",
    sort: SORT_KEYS.includes(sort) ? sort : "pop",
  };
}

export function filtersToQuery(f: Filters): string {
  const sp = new URLSearchParams();
  if (f.q.trim()) sp.set("q", f.q.trim());
  if (f.price !== "all") sp.set("narx", f.price);
  if (f.sizes.length) sp.set("olcham", f.sizes.join(","));
  if (f.colors.length) sp.set("rang", f.colors.join(","));
  if (f.sale) sp.set("chegirma", "1");
  if (f.sort !== "pop") sp.set("saralash", f.sort);
  const s = sp.toString();
  return s ? `?${s}` : "";
}

export function activeFilterCount(f: Filters, presetSale = false): number {
  return (f.price !== "all" ? 1 : 0) + f.sizes.length + f.colors.length + (f.sale && !presetSale ? 1 : 0);
}

function haystack(p: Product): string {
  return normalize(
    [p.name, CATEGORY_NAME[p.category], TYPE_WORDS[p.type], p.variants.map((v) => COLORS[v.color].name).join(" "), p.material].join(" "),
  );
}

export function applyFilters(products: Product[], f: Filters): Product[] {
  const terms = normalize(f.q).split(" ").filter(Boolean);
  const list = products.filter((p) => {
    if (f.sale && !p.oldPrice) return false;
    if (f.price === "lt200" && p.price >= 200000) return false;
    if (f.price === "200-500" && (p.price < 200000 || p.price > 500000)) return false;
    if (f.price === "gt500" && p.price <= 500000) return false;
    if (f.sizes.length && !p.sizes.some((s) => f.sizes.includes(s))) return false;
    if (f.colors.length && !p.variants.some((v) => f.colors.includes(v.color))) return false;
    if (terms.length) {
      const hay = haystack(p);
      if (!terms.every((t) => hay.includes(t))) return false;
    }
    return true;
  });
  const byPop = (a: Product, b: Product) => b.popularity - a.popularity || a.id - b.id;
  switch (f.sort) {
    case "cheap": return list.sort((a, b) => a.price - b.price || a.id - b.id);
    case "exp": return list.sort((a, b) => b.price - a.price || a.id - b.id);
    case "new": return list.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew) || b.id - a.id);
    default: return list.sort(byPop);
  }
}
