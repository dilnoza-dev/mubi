"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { placeOrder, type OrderField, type OrderFormState } from "@/app/buyurtma/actions";
import { COLORS } from "@/data/colors";
import { t } from "@/i18n/uz";
import { cart, useCart } from "@/lib/cart-store";
import { formatPhone, formatSum, sizeLabel } from "@/lib/format";
import { DISTRICTS, SETTINGS } from "@/lib/settings";
import type { DeliveryMethod, Product } from "@/lib/types";
import { useHydrated } from "@/lib/use-hydrated";
import { resolveCart } from "./CartView";

export const LAST_ORDER_KEY = "mubi-last-order";

function FieldError({ id, msg }: { id: string; msg?: string }) {
  return msg ? <p className="field-error" id={id}>{msg}</p> : null;
}

export function CheckoutForm({ products }: { products: Product[] }) {
  const hydrated = useHydrated();
  const items = useCart();
  const router = useRouter();
  const [state, action, pending] = useActionState<OrderFormState, FormData>(placeOrder, null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [delivery, setDelivery] = useState<DeliveryMethod>("kuryer");
  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (state?.ok) {
      try {
        window.sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(state.order));
      } catch {
        /* sessionStorage yopiq bo'lsa ham davom etamiz */
      }
      cart.clear();
      router.push("/buyurtma/tasdiq");
    }
  }, [state, router]);

  useEffect(() => {
    if (state && !state.ok) {
      const first = (["name", "phone", "district", "address"] as OrderField[]).find((f) => state.errors[f]);
      if (first) document.getElementById(`f-${first}`)?.focus();
    }
  }, [state]);

  if (!hydrated) return <p className="muted loading">…</p>;

  const lines = resolveCart(items, products).filter((l) => l.product && !l.problem);
  if (!lines.length && !state?.ok) {
    return (
      <div className="empty">
        <p className="empty-title">{t.checkout.emptyTitle}</p>
        <p className="muted">{t.checkout.emptyText}</p>
        <Link className="btn btn-primary" href="/katalog">{t.cart.toCatalog}</Link>
      </div>
    );
  }

  const errors = state && !state.ok ? state.errors : {};
  const courier = delivery === "kuryer";
  const subtotal = lines.reduce((s, l) => s + l.product!.price * l.item.qty, 0);
  const fee = courier ? SETTINGS.deliveryFee : 0;
  const invalid = (f: OrderField) => (errors[f] ? { "aria-invalid": true, "aria-describedby": `e-${f}` } : {});

  return (
    <div className="checkout">
      <form action={action} className="form" noValidate>
        <input type="hidden" name="items" value={JSON.stringify(lines.map((l) => l.item))} />

        {(errors.cart || errors.form) && (
          <p className="form-alert" role="alert">
            {errors.cart ?? errors.form} {errors.cart && <Link href="/savatcha">{t.checkout.editCart}</Link>}
          </p>
        )}

        <fieldset>
          <legend>{t.checkout.contact}</legend>
          <div className="row-2">
            <div className={`field${errors.name ? " invalid" : ""}`}>
              <label htmlFor="f-name">{t.checkout.name}</label>
              <input id="f-name" name="name" autoComplete="name" placeholder={t.checkout.namePlaceholder} value={name} onChange={(e) => setName(e.target.value)} {...invalid("name")} />
              <FieldError id="e-name" msg={errors.name} />
            </div>
            <div className={`field${errors.phone ? " invalid" : ""}`}>
              <label htmlFor="f-phone">{t.checkout.phone}</label>
              <input id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+998 90 123 45 67" value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} {...invalid("phone")} />
              <FieldError id="e-phone" msg={errors.phone} />
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend>{t.checkout.delivery}</legend>
          <label className="choice">
            <input type="radio" name="delivery" value="kuryer" checked={courier} onChange={() => setDelivery("kuryer")} />
            <span><b>{t.checkout.courier}</b><small>{t.checkout.courierWhen(SETTINGS.courierHours)}</small></span>
            <span className="fee">{formatSum(SETTINGS.deliveryFee)}</span>
          </label>
          <label className="choice">
            <input type="radio" name="delivery" value="olib" checked={!courier} onChange={() => setDelivery("olib")} />
            <span><b>{t.checkout.pickup}</b><small>{t.checkout.pickupWhen(SETTINGS.pickupShort, SETTINGS.pickupFrom)}</small></span>
            <span className="fee">{t.checkout.free}</span>
          </label>
          {courier && (
            <div className="row-2">
              <div className={`field${errors.district ? " invalid" : ""}`}>
                <label htmlFor="f-district">{t.checkout.district}</label>
                <select id="f-district" name="district" value={district} onChange={(e) => setDistrict(e.target.value)} {...invalid("district")}>
                  <option value="">{t.checkout.districtPlaceholder}</option>
                  {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
                <FieldError id="e-district" msg={errors.district} />
              </div>
              <div className={`field${errors.address ? " invalid" : ""}`}>
                <label htmlFor="f-address">{t.checkout.address}</label>
                <input id="f-address" name="address" autoComplete="street-address" placeholder={t.checkout.addressPlaceholder} value={address} onChange={(e) => setAddress(e.target.value)} {...invalid("address")} />
                <FieldError id="e-address" msg={errors.address} />
              </div>
            </div>
          )}
        </fieldset>

        <fieldset>
          <legend>{t.checkout.payment}</legend>
          <label className="choice">
            <input type="radio" name="payment" value="naqd" checked readOnly />
            <span><b>{t.checkout.cash}</b><small>{courier ? t.checkout.cashCourier : t.checkout.cashPickup}</small></span>
            <span />
          </label>
          <p className="hint">{t.checkout.cardSoon}</p>
        </fieldset>

        <fieldset>
          <legend>{t.checkout.note}</legend>
          <div className="field">
            <label htmlFor="f-note">{t.checkout.noteLabel} <span>{t.checkout.optional}</span></label>
            <textarea id="f-note" name="note" placeholder={t.checkout.notePlaceholder} value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
        </fieldset>

        <button type="submit" className="btn btn-primary" disabled={pending}>{pending ? t.checkout.submitting : t.checkout.submit}</button>
      </form>

      <aside className="summary" aria-labelledby="h-sum2">
        <h2 id="h-sum2">{t.checkout.yourOrder}</h2>
        <ul className="sum-items">
          {lines.map((l) => (
            <li key={l.key}>
              <span>{l.product!.name}, {COLORS[l.item.color].name.toLowerCase()}, {sizeLabel(l.product!, l.item.size)} × {l.item.qty}</span>
              <b>{formatSum(l.product!.price * l.item.qty)}</b>
            </li>
          ))}
        </ul>
        <dl>
          <div><dt>{t.checkout.products}</dt><dd>{formatSum(subtotal)}</dd></div>
          <div><dt>{t.cart.delivery}</dt><dd>{fee ? formatSum(fee) : t.checkout.free}</dd></div>
        </dl>
        <div className="total"><span>{t.cart.total}</span><b>{formatSum(subtotal + fee)}</b></div>
        <Link className="btn-link" href="/savatcha">{t.checkout.editCart}</Link>
      </aside>
    </div>
  );
}
