"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { t } from "@/i18n/uz";
import { formatSum } from "@/lib/format";
import { SETTINGS } from "@/lib/settings";
import type { PlacedOrder } from "@/lib/types";
import { Icon } from "./Icons";

const KEY = "mubi-last-order";

function readRaw(): string | null {
  try {
    return window.sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function OrderConfirmation() {
  // undefined — server render; null — buyurtma yo'q; string — saqlangan buyurtma
  const raw = useSyncExternalStore<string | null | undefined>(() => () => {}, readRaw, () => undefined);
  const order = useMemo<PlacedOrder | null>(() => {
    if (!raw) return null;
    try {
      return JSON.parse(raw) as PlacedOrder;
    } catch {
      return null;
    }
  }, [raw]);

  if (raw === undefined) return <p className="muted loading">{t.confirm.loading}</p>;

  if (!order) {
    return (
      <div className="empty">
        <p className="empty-title">{t.confirm.missingTitle}</p>
        <p className="muted">{t.confirm.missingText}</p>
        <Link className="btn btn-primary" href="/katalog">{t.notFound.cta}</Link>
      </div>
    );
  }

  const courier = order.delivery === "kuryer";
  return (
    <div className="confirm">
      <div className="confirm-mark"><Icon name="check" /></div>
      <h1>{t.confirm.thanks(order.name)}</h1>
      <div><p className="muted small">{t.confirm.number}</p><p className="order-no">{order.number}</p></div>
      {SETTINGS.demoMode && <p className="demo-note">{t.confirm.demoNote}</p>}
      <dl className="kv">
        <div><dt>{t.confirm.phone}</dt><dd>{order.phone}</dd></div>
        <div>
          <dt>{t.confirm.delivery}</dt>
          <dd>
            {courier ? t.confirm.courierLine(order.deliveryDate, SETTINGS.courierHours) : t.confirm.pickupLine(order.deliveryDate, SETTINGS.pickupFrom)}
            <br />
            {courier ? `${order.district} tumani, ${order.address}` : SETTINGS.pickupShort}
          </dd>
        </div>
        <div><dt>{t.confirm.payment}</dt><dd>{courier ? t.confirm.cashCourier : t.confirm.cashPickup}</dd></div>
        {order.note && <div><dt>{t.confirm.note}</dt><dd>{order.note}</dd></div>}
        <div>
          <dt>{t.confirm.items}</dt>
          <dd>{order.lines.map((l, i) => <span key={i} className="kv-line">{l.name} ({l.color}, {l.size}) × {l.qty}</span>)}</dd>
        </div>
        <div><dt>{t.confirm.fee}</dt><dd>{order.fee ? formatSum(order.fee) : t.checkout.free}</dd></div>
        <div><dt>{t.confirm.total}</dt><dd><b>{formatSum(order.total)}</b></dd></div>
      </dl>
      <div className="confirm-cta">
        <Link className="btn btn-primary" href="/katalog">{t.confirm.continue}</Link>
        <Link className="btn btn-ghost" href="/">{t.confirm.home}</Link>
      </div>
    </div>
  );
}
