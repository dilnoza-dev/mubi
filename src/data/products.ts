import type { ColorKey, Product, Variant } from "@/lib/types";

/*
 * Namunaviy katalog (demo). 2-bosqichda bu ma'lumotlar Supabase'ga ko'chiriladi,
 * shuning uchun tuzilma jadvallarga mos: mahsulot → ranglar (variant) → o'lcham bo'yicha qoldiq.
 */

const LETTER = ["XS", "S", "M", "L", "XL"];
const ONE = ["Yagona"];

/** Har bir o'lchamga bir xil qoldiq beradi; `out` dagi o'lchamlar tugagan (0). */
function v(color: ColorKey, image: string, sizes: string[], out: string[] = [], qty = 6): Variant {
  return {
    color,
    image: `/img/${image}.webp`,
    stock: Object.fromEntries(sizes.map((s) => [s, out.includes(s) ? 0 : qty])),
  };
}

const w = (from: string, to: string) => LETTER.slice(LETTER.indexOf(from), LETTER.indexOf(to) + 1);
const shoes = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => String(from + i));

export const PRODUCTS: Product[] = [
  // ---------- Ayollar ----------
  {
    id: 1, slug: "yozgi-koylak", name: "Yozgi ko’ylak", category: "ayollar", type: "dress",
    price: 459000, sizes: w("XS", "L"), isNew: true, popularity: 8,
    material: "100% viskoza",
    description: "Yengil, oqib turadigan matodan yozgi ko’ylak. Issiq kunlar va dam olish uchun.",
    variants: [v("oq", "w-yozgi-oq", w("XS", "L")), v("havorang", "w-yozgi-havorang", w("XS", "L"), ["XS"])],
  },
  {
    id: 2, slug: "gulli-midi-koylak", name: "Gulli midi ko’ylak", category: "ayollar", type: "dress",
    price: 529000, sizes: w("XS", "XL"), popularity: 9,
    material: "100% paxta poplin",
    description: "Belbog’li, keng etakli midi ko’ylak. Yorqin gul naqshi bayram kayfiyatini beradi.",
    variants: [v("qizil", "w-gulli-qizil", w("XS", "XL"))],
  },
  {
    id: 3, slug: "jinsi-koylak", name: "Jinsi ko’ylak", category: "ayollar", type: "dress",
    price: 439000, sizes: w("XS", "L"), popularity: 7,
    material: "100% paxta denim",
    description: "Tugmali, qisqa yengli jinsi ko’ylak. Krossovka bilan ham, sandal bilan ham chiroyli.",
    variants: [v("havorang", "w-jinsi-havorang", w("XS", "L"))],
  },
  {
    id: 4, slug: "kechki-koylak", name: "Kechki ko’ylak", category: "ayollar", type: "dress",
    price: 789000, oldPrice: 949000, sizes: w("XS", "L"), popularity: 6,
    material: "95% poliester, 5% elastan",
    description: "Qomatga yopishib turadigan uzun kechki ko’ylak. To’y va tantanalar uchun.",
    variants: [v("qizil", "w-kechki-qizil", w("XS", "L")), v("binafsha", "w-kechki-binafsha", w("XS", "L"))],
  },
  {
    id: 5, slug: "plisse-yubka", name: "Plisse yubka", category: "ayollar", type: "skirt",
    price: 329000, oldPrice: 399000, sizes: w("XS", "L"), popularity: 7,
    material: "100% poliester, plisse",
    description: "Mayda burmali yubka. Rezinkali beli kun bo’yi qulaylik beradi.",
    variants: [v("kulrang", "w-plisse-kulrang", w("XS", "L")), v("oq", "w-plisse-oq", w("XS", "L"))],
  },
  {
    id: 6, slug: "trikotaj-sviter", name: "Trikotaj sviter", category: "ayollar", type: "sweater",
    price: 419000, sizes: w("S", "L"), isNew: true, popularity: 10,
    material: "70% paxta, 30% jun",
    description: "Yumshoq trikotaj sviter. Salqin kunlarda yolg’iz, sovuqda palto ostida kiyiladi.",
    variants: [v("sariq", "w-sviter-apelsin", w("S", "L")), v("qizil", "w-sviter-qizil", w("S", "L"), ["S"])],
  },
  {
    id: 7, slug: "klassik-trench", name: "Klassik trench", category: "ayollar", type: "coat",
    price: 899000, oldPrice: 1090000, sizes: w("XS", "XL"), popularity: 8,
    material: "Paxta gabardin, suv o’tkazmaydigan qoplama",
    description: "Kamarli klassik trench. Yomg’irli kuz va bahor uchun ishonchli tanlov.",
    variants: [v("qum", "w-trench-qum", w("XS", "XL"))],
  },
  {
    id: 8, slug: "parka", name: "Parka", category: "ayollar", type: "coat",
    price: 849000, sizes: w("S", "L"), isNew: true, popularity: 7,
    material: "100% paxta, yengil astar",
    description: "Ko’p cho’ntakli erkin parka. Shamolli kuz va iliq qish kunlari uchun.",
    variants: [v("zaytun", "w-parka-zaytun", w("S", "L"))],
  },
  {
    id: 9, slug: "yengil-bomber", name: "Yengil bomber", category: "ayollar", type: "jacket",
    price: 629000, sizes: w("S", "L"), popularity: 5,
    material: "100% neylon, yengil astar",
    description: "Shamoldan himoya qiladigan yengil bomber. Bahor va kuz uchun.",
    variants: [v("terrakota", "w-bomber-terrakota", w("S", "L"))],
  },
  {
    id: 30, slug: "chunky-krossovka", name: "Chunky krossovka", category: "ayollar", type: "sneakers",
    price: 599000, oldPrice: 699000, sizes: shoes(36, 40), popularity: 8,
    material: "Eko-teri va to’qima, qalin taglik",
    description: "Qalin taglikli rang-barang krossovka. Oddiy kiyimga yorqinlik qo’shadi.",
    variants: [v("rangli", "s-chunky-rangli", shoes(36, 40))],
  },

  // ---------- Erkaklar ----------
  {
    id: 10, slug: "paxta-futbolka", name: "Paxta futbolka", category: "erkaklar", type: "tshirt",
    price: 159000, sizes: w("S", "XL"), popularity: 10,
    material: "100% paxta, 200 g/m²",
    description: "Qalin paxtadan tikilgan, yelkasi biroz tushirilgan erkin futbolka.",
    variants: [
      v("oq", "m-futbolka-oq", w("S", "XL")),
      v("qora", "m-futbolka-qora", w("S", "XL")),
      v("kulrang", "m-futbolka-kulrang", w("S", "XL")),
    ],
  },
  {
    id: 11, slug: "oksford-koylak", name: "Oksford ko’ylak", category: "erkaklar", type: "shirt",
    price: 299000, sizes: w("S", "XL"), popularity: 9,
    material: "100% paxta, oksford to’qima",
    description: "Tugmali yoqali klassik ko’ylak. Ofis uchun ham, dam olish kuni uchun ham.",
    variants: [
      v("oq", "m-koylak-oq", w("S", "XL"), ["XL"]),
      v("havorang", "m-koylak-havorang", w("S", "XL")),
      v("kok", "m-koylak-kok", w("S", "XL")),
    ],
  },
  {
    id: 12, slug: "svitshot", name: "Svitshot", category: "erkaklar", type: "sweatshirt",
    price: 349000, sizes: w("S", "XL"), popularity: 8,
    material: "80% paxta, 20% poliester, ichi tukli",
    description: "Ichi yumshoq, erkin bichimli svitshot. Har kuni kiyish uchun qulay.",
    variants: [v("qora", "m-svitshot-qora", w("S", "XL")), v("oq", "m-svitshot-oq", w("S", "XL"))],
  },
  {
    id: 13, slug: "kapyushonli-xudi", name: "Kapyushonli xudi", category: "erkaklar", type: "hoodie",
    price: 389000, oldPrice: 459000, sizes: w("S", "XL"), popularity: 9,
    material: "80% paxta, 20% poliester, ichi tukli",
    description: "Ichi yumshoq tukli issiq xudi. Old cho’ntagi va bog’ichli kapyushoni bor.",
    variants: [v("kulrang", "m-xudi-kulrang", w("S", "XL"))],
  },
  {
    id: 14, slug: "denim-kurtka", name: "Denim kurtka", category: "erkaklar", type: "jacket",
    price: 549000, oldPrice: 649000, sizes: w("S", "XL"), popularity: 6,
    material: "100% paxta denim",
    description: "Ko’krak cho’ntaklari bor klassik jinsi kurtka. Yillar davomida kiyiladi.",
    variants: [v("kok", "m-denim-kok", w("S", "XL")), v("havorang", "m-denim-havorang", w("S", "XL"))],
  },
  {
    id: 15, slug: "teri-kurtka", name: "Teri kurtka", category: "erkaklar", type: "jacket",
    price: 990000, sizes: w("M", "XL"), isNew: true, popularity: 7,
    material: "Tabiiy qo’y terisi, viskoza astar",
    description: "Molniyali klassik teri kurtka. Vaqt o’tgan sari chiroyliroq ko’rinadi.",
    variants: [v("qora", "m-teri-qora", w("M", "XL"), [], 3)],
  },
  {
    id: 16, slug: "puxovik", name: "Puxovik", category: "erkaklar", type: "coat",
    price: 799000, sizes: w("S", "XL"), isNew: true, popularity: 8,
    material: "Neylon, ichi sintetik pux",
    description: "Yengil va issiq puxovik. Toshkent qishi uchun yetarli.",
    variants: [v("qora", "m-puxovik-qora", w("S", "XL"))],
  },
  {
    id: 17, slug: "chinos-shim", name: "Chinos shim", category: "erkaklar", type: "pants",
    price: 349000, sizes: w("S", "XL"), popularity: 8,
    material: "97% paxta, 3% elastan",
    description: "Toraygan bichimli chinos. Ko’ylak bilan ham, futbolka bilan ham mos keladi.",
    variants: [v("qum", "m-chinos-qum", w("S", "XL")), v("qora", "m-chinos-qora", w("S", "XL"))],
  },
  {
    id: 18, slug: "klassik-pidjak", name: "Klassik pidjak", category: "erkaklar", type: "blazer",
    price: 959000, sizes: w("M", "XL"), popularity: 6,
    material: "70% jun, 30% poliester",
    description: "Katak naqshli bir qatorli pidjak. Ofis va tadbirlar uchun.",
    variants: [v("kok", "m-pidjak-kok", w("M", "XL"), [], 3)],
  },
  {
    id: 28, slug: "teri-krossovka", name: "Teri krossovka", category: "erkaklar", type: "sneakers",
    price: 689000, sizes: shoes(40, 44), isNew: true, popularity: 9,
    material: "Tabiiy teri va zamsh, rezina taglik",
    description: "Minimal dizayndagi teri krossovka. Har qanday kiyim bilan mos keladi.",
    variants: [v("qum", "s-teri-qum", shoes(40, 44), ["44"])],
  },
  {
    id: 29, slug: "yengil-krossovka", name: "Yengil krossovka", category: "erkaklar", type: "sneakers",
    price: 549000, sizes: shoes(40, 44), popularity: 8,
    material: "To’r to’qima, yengil EVA taglik",
    description: "Nafas oladigan to’r matodan yengil krossovka. Kun bo’yi yurish uchun qulay.",
    variants: [v("kulrang", "s-yengil-kulrang", shoes(40, 44))],
  },

  // ---------- Aksessuarlar ----------
  {
    id: 19, slug: "teri-sumka", name: "Teri sumka", category: "aksessuarlar", type: "bag",
    price: 599000, sizes: ONE, isNew: true, popularity: 8,
    material: "Tabiiy teri",
    description: "Tutqichli o’rta hajmli sumka. Ichida ikki bo’lim va molniyali cho’ntak bor.",
    variants: [v("qizil", "a-sumka-qizil", ONE), v("firuza", "a-sumka-yashil", ONE)],
  },
  {
    id: 20, slug: "zanjirli-sumka", name: "Zanjirli sumka", category: "aksessuarlar", type: "bag",
    price: 459000, sizes: ONE, popularity: 7,
    material: "Eko-teri, metall zanjir",
    description: "Zanjir tasmali ixcham sumka. Kechki chiqish uchun mos.",
    variants: [v("pushti", "a-zanjir-pushti", ONE), v("kulrang", "a-zanjir-kulrang", ONE)],
  },
  {
    id: 21, slug: "toqima-sumka", name: "To’qima sumka", category: "aksessuarlar", type: "bag",
    price: 389000, sizes: ONE, popularity: 5,
    material: "Rotang va tabiiy teri",
    description: "Qo’lda to’qilgan savat-sumka. Yozgi kiyimlar bilan juda chiroyli.",
    variants: [v("sariq", "a-savat-apelsin", ONE)],
  },
  {
    id: 22, slug: "teri-ryukzak", name: "Teri ryukzak", category: "aksessuarlar", type: "backpack",
    price: 689000, sizes: ONE, popularity: 7,
    material: "Tabiiy teri",
    description: "15 dyuymli noutbuk sig’adigan teri ryukzak.",
    variants: [v("jigarrang", "a-ryukzak-jigarrang", ONE), v("bordo", "a-ryukzak-bordo", ONE)],
  },
  {
    id: 23, slug: "beysbolka", name: "Beysbolka", category: "aksessuarlar", type: "cap",
    price: 149000, sizes: ONE, popularity: 6,
    material: "100% paxta, orqasi sozlanadi",
    description: "Yumshoq tepali klassik beysbolka.",
    variants: [v("oq", "a-kepka-oq", ONE), v("kulrang", "a-kepka-kulrang", ONE)],
  },
  {
    id: 24, slug: "minimal-soat", name: "Minimal soat", category: "aksessuarlar", type: "watch",
    price: 749000, sizes: ONE, popularity: 7,
    material: "Po’lat korpus, teri tasma",
    description: "38 mm korpusli kvars soat. Suvga 3 ATM gacha chidamli.",
    variants: [v("jigarrang", "a-soat-jigarrang", ONE, [], 2), v("tilla", "a-soat-tilla", ONE, [], 2)],
  },
  {
    id: 25, slug: "quyosh-kozoynagi", name: "Quyosh ko’zoynagi", category: "aksessuarlar", type: "sunglasses",
    price: 249000, oldPrice: 299000, sizes: ONE, popularity: 6,
    material: "Metall ramka, UV400 linzalar",
    description: "UV400 himoyali ko’zoynak. G’ilofi bilan birga.",
    variants: [v("tilla", "a-kozoynak-tilla", ONE), v("jigarrang", "a-kozoynak-jigarrang", ONE)],
  },
  {
    id: 26, slug: "teri-hamyon", name: "Teri hamyon", category: "aksessuarlar", type: "wallet",
    price: 219000, sizes: ONE, popularity: 5,
    material: "Tabiiy teri",
    description: "6 ta karta va naqd pul uchun bo’limli ixcham hamyon.",
    variants: [v("jigarrang", "a-hamyon-jigarrang", ONE)],
  },
  {
    id: 27, slug: "teri-kamar", name: "Teri kamar", category: "aksessuarlar", type: "belt",
    price: 189000, sizes: ["90", "100", "110"], popularity: 5,
    material: "Tabiiy teri, metall to’qa",
    description: "Eni 3,5 sm bo’lgan klassik kamar.",
    variants: [v("jigarrang", "a-kamar-jigarrang", ["90", "100", "110"])],
  },
];
