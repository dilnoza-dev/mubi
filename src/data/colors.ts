import type { ColorKey } from "@/lib/types";

/** Rang nomi va namuna rangi (swatch). `hex` CSS fon qiymati sifatida ishlatiladi. */
export const COLORS: Record<ColorKey, { name: string; hex: string }> = {
  qora: { name: "Qora", hex: "#1F1D1B" },
  oq: { name: "Oq", hex: "#F5F2EC" },
  kulrang: { name: "Kulrang", hex: "#9A9893" },
  qum: { name: "Qum", hex: "#CDB48E" },
  zaytun: { name: "Zaytun", hex: "#6E7350" },
  kok: { name: "To’q ko’k", hex: "#25304A" },
  havorang: { name: "Havorang", hex: "#9DB7CF" },
  jigarrang: { name: "Jigarrang", hex: "#7A4E32" },
  terrakota: { name: "Terrakota", hex: "#B4512E" },
  qizil: { name: "Qizil", hex: "#C0262D" },
  bordo: { name: "Bordo", hex: "#6E1F2E" },
  binafsha: { name: "Binafsha", hex: "#5E2A6E" },
  sariq: { name: "To’q sariq", hex: "#E8862A" },
  pushti: { name: "Pushti", hex: "#E9B7C0" },
  firuza: { name: "Firuza", hex: "#1F6F6B" },
  tilla: { name: "Tilla", hex: "#C9A45C" },
  rangli: { name: "Rang-barang", hex: "conic-gradient(#E8862A 0 25%, #1F6F6B 0 50%, #C0262D 0 75%, #F5F2EC 0)" },
};

export const COLOR_ORDER = Object.keys(COLORS) as ColorKey[];
