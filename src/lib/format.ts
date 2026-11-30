import type { Product } from "@/lib/types";

const NBSP = " ";

/** 489000 → "489 000 so’m" */
export function formatSum(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP) + `${NBSP}so’m`;
}

export function discountPercent(p: Pick<Product, "price" | "oldPrice">): number {
  return p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
}

export function sizeLabel(p: Pick<Product, "type">, size: string): string {
  return p.type === "belt" ? `${size} sm` : size;
}

/** Faqat 9 ta raqamni qaytaradi (998 kodisiz). */
export function phoneDigits(v: string): string {
  let d = v.replace(/\D/g, "");
  if (d.startsWith("998")) d = d.slice(3);
  return d.slice(0, 9);
}

/** "901234567" → "+998 90 123 45 67" */
export function formatPhone(v: string): string {
  const d = phoneDigits(v);
  const parts = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean);
  return "+998 " + parts.join(" ");
}

/** Qidiruv uchun: kichik harf, apostroflarsiz. */
export function normalize(s: string): string {
  return s.toLowerCase().replace(/[’'ʻʼ‘`]/g, "").replace(/\s+/g, " ").trim();
}
