"use client";

import Link from "next/link";
import { t } from "@/i18n/uz";
import { hideToast, useToast } from "@/lib/toast-store";

export function Toaster() {
  const toast = useToast();
  return (
    <div className="toast" role="status" aria-live="polite" hidden={!toast}>
      <span>{toast?.message}</span>
      <Link href="/savatcha" onClick={hideToast}>{t.toast.viewCart}</Link>
    </div>
  );
}
