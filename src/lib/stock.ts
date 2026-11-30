import type { Product } from "@/lib/types";

/*
 * Qoldiq bo'yicha sof funksiyalar: ma'lumotlar manbasiga bog'liq emas,
 * shuning uchun server va brauzer komponentlarida ham ishlaydi.
 */

export function variantStock(p: Product, color: string, size: string): number {
  return p.variants.find((v) => v.color === color)?.stock[size] ?? 0;
}

export function isSoldOut(p: Product): boolean {
  return p.variants.every((v) => Object.values(v.stock).every((n) => n <= 0));
}
