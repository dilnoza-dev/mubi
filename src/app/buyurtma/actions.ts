"use server";

import { COLORS } from "@/data/colors";
import { t } from "@/i18n/uz";
import { getProducts } from "@/lib/catalog";
import { formatPhone, phoneDigits, sizeLabel } from "@/lib/format";
import { DISTRICTS, SETTINGS } from "@/lib/settings";
import { variantStock } from "@/lib/stock";
import type { DeliveryMethod, OrderLine, PlacedOrder } from "@/lib/types";

export type OrderField = "name" | "phone" | "district" | "address";

export type OrderFormState =
  | { ok: false; errors: Partial<Record<OrderField | "cart" | "form", string>> }
  | { ok: true; order: PlacedOrder }
  | null;

const WEEKDAYS: Record<string, string> = {
  Mon: "dushanba", Tue: "seshanba", Wed: "chorshanba", Thu: "payshanba", Fri: "juma", Sat: "shanba", Sun: "yakshanba",
};
const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];

/** Toshkent vaqti bo'yicha ertangi sana: "1-dekabr, seshanba". */
function tomorrowInTashkent(): string {
  const d = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tashkent", day: "numeric", month: "numeric", weekday: "short" })
      .formatToParts(d).map((p) => [p.type, p.value]),
  );
  return `${parts.day}-${MONTHS[Number(parts.month) - 1]}, ${WEEKDAYS[parts.weekday] ?? ""}`;
}

interface RawItem { productId: number; color: string; size: string; qty: number }

/**
 * Buyurtmani tekshiradi va narxlarni serverdagi katalog bo'yicha qayta hisoblaydi
 * (brauzerdan kelgan narxga ishonilmaydi).
 * 2-bosqich: buyurtma Supabase'ga yoziladi; 4-bosqich: Telegram guruhga xabar yuboriladi.
 */
export async function placeOrder(_prev: OrderFormState, formData: FormData): Promise<OrderFormState> {
  const name = String(formData.get("name") ?? "").trim().slice(0, 80);
  const phone = String(formData.get("phone") ?? "");
  const delivery: DeliveryMethod = formData.get("delivery") === "olib" ? "olib" : "kuryer";
  const district = String(formData.get("district") ?? "");
  const address = String(formData.get("address") ?? "").trim().slice(0, 200);
  const note = String(formData.get("note") ?? "").trim().slice(0, 500);

  const errors: Partial<Record<OrderField | "cart" | "form", string>> = {};
  if (name.length < 2) errors.name = t.checkout.errName;
  if (phoneDigits(phone).length !== 9) errors.phone = t.checkout.errPhone;
  if (delivery === "kuryer") {
    if (!(DISTRICTS as readonly string[]).includes(district)) errors.district = t.checkout.errDistrict;
    if (address.length < 5) errors.address = t.checkout.errAddress;
  }

  let items: RawItem[] = [];
  try {
    const parsed: unknown = JSON.parse(String(formData.get("items") ?? "[]"));
    if (Array.isArray(parsed)) items = parsed as RawItem[];
  } catch {
    errors.form = t.checkout.errGeneric;
  }

  const products = await getProducts();
  const lines: OrderLine[] = [];
  for (const raw of items.slice(0, 50)) {
    const p = products.find((x) => x.id === Number(raw?.productId));
    const qty = Number(raw?.qty);
    const color = String(raw?.color ?? "");
    const size = String(raw?.size ?? "");
    if (!p || !Number.isInteger(qty) || qty < 1 || qty > SETTINGS.maxQtyPerLine || !p.sizes.includes(size) || variantStock(p, color, size) < qty) {
      errors.cart = t.checkout.errCart;
      break;
    }
    lines.push({ name: p.name, color: COLORS[color as keyof typeof COLORS].name, size: sizeLabel(p, size), qty, price: p.price, sum: p.price * qty });
  }
  if (!lines.length && !errors.cart) errors.cart = t.checkout.errCart;

  if (Object.keys(errors).length) return { ok: false, errors };

  const subtotal = lines.reduce((s, l) => s + l.sum, 0);
  const fee = delivery === "kuryer" ? SETTINGS.deliveryFee : 0;
  return {
    ok: true,
    order: {
      number: "MB-" + String(Math.floor(10000 + Math.random() * 90000)),
      name,
      phone: formatPhone(phone),
      delivery,
      district: delivery === "kuryer" ? district : "",
      address: delivery === "kuryer" ? address : "",
      note,
      deliveryDate: tomorrowInTashkent(),
      lines,
      subtotal,
      fee,
      total: subtotal + fee,
    },
  };
}
