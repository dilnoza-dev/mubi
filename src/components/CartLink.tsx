"use client";

import Link from "next/link";
import { t } from "@/i18n/uz";
import { useCart } from "@/lib/cart-store";
import { Icon } from "./Icons";

export function CartLink() {
  const items = useCart();
  const n = items.reduce((s, i) => s + i.qty, 0);
  return (
    <Link className="cart-btn" href="/savatcha" aria-label={t.header.cartAria(n)}>
      <Icon name="bag" />
      <span>{t.header.cart}</span>
      <b className={n === 0 ? "zero" : undefined}>{n}</b>
    </Link>
  );
}
