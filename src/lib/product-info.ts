import type { Product, ProductType } from "@/lib/types";

/** Material va turiga qarab parvarish matni. */
export function careText(p: Product): string {
  const m = p.material.toLowerCase();
  if (p.type === "watch") return "Suvga 3 ATM gacha chidamli: yomg’ir va qo’l yuvishga bardosh beradi, suzish uchun mo’ljallanmagan. Teri tasmani namlikdan saqlang.";
  if (p.type === "sunglasses") return "Mikrofibra salfetka bilan arting va g’ilofida saqlang. Issiq mashina ichida qoldirmang.";
  if (p.type === "sneakers") return "Nam mato bilan arting, kir yuvish mashinasida yuvmang. Xona haroratida quriting.";
  if (m.includes("teri") || m.includes("rotang")) return "Quruq yumshoq mato bilan arting. Namlikdan va to’g’ridan-to’g’ri quyosh nuridan saqlang.";
  if (/jun|merinos|kashmir/.test(m)) return "30°C da “jun” rejimida yoki qo’lda yuving. Siqmang, tekis yoyib quriting.";
  if (m.includes("pux")) return "30°C da nozik rejimda yuving. Quritganda bir necha marta silkitib qo’ying.";
  return "30°C da teskarisiga ag’darib yuving. O’rtacha haroratda dazmollang, oqartiruvchi ishlatmang.";
}

const NON_CLOTHING: ProductType[] = ["bag", "backpack", "cap", "belt", "watch", "sunglasses", "wallet", "sneakers"];

export interface SizeChart {
  head: string[];
  rows: string[][];
}

/** O'lchamlar jadvali (sm). Faqat mahsulotda bor o'lchamlar qaytadi. */
export function sizeChart(p: Product): SizeChart | null {
  let chart: SizeChart;
  if (!NON_CLOTHING.includes(p.type) && p.category === "ayollar") {
    chart = {
      head: ["O’lcham", "Ko’krak, sm", "Bel, sm", "Son, sm"],
      rows: [["XS", "80–84", "62–66", "86–90"], ["S", "84–88", "66–70", "90–94"], ["M", "88–92", "70–74", "94–98"], ["L", "92–96", "74–78", "98–102"], ["XL", "96–100", "78–82", "102–106"]],
    };
  } else if (!NON_CLOTHING.includes(p.type)) {
    chart = {
      head: ["O’lcham", "Ko’krak, sm", "Bel, sm", "Bo’y, sm"],
      rows: [["S", "88–92", "76–80", "170–176"], ["M", "92–96", "80–84", "174–180"], ["L", "96–100", "84–88", "178–184"], ["XL", "100–104", "88–92", "182–188"]],
    };
  } else if (p.type === "sneakers") {
    chart = {
      head: ["O’lcham (EU)", "Oyoq uzunligi, sm"],
      rows: [["36", "23,0"], ["37", "23,7"], ["38", "24,3"], ["39", "25,0"], ["40", "25,5"], ["41", "26,2"], ["42", "26,8"], ["43", "27,5"], ["44", "28,2"]],
    };
  } else if (p.type === "belt") {
    chart = { head: ["O’lcham", "Bel aylanasi, sm"], rows: [["90", "80–90"], ["100", "90–100"], ["110", "100–110"]] };
  } else {
    return null;
  }
  return { head: chart.head, rows: chart.rows.filter((r) => p.sizes.includes(r[0])) };
}
