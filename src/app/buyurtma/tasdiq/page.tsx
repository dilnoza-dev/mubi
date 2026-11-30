import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/OrderConfirmation";

export const metadata: Metadata = { title: "Buyurtma qabul qilindi", robots: { index: false } };

export default function ConfirmPage() {
  return (
    <div className="shell page">
      <OrderConfirmation />
    </div>
  );
}
