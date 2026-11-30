/*
 * Do'kon sozlamalari. 3-bosqichda bular admin panelning "Sozlamalar" bo'limiga
 * (Supabase jadvaliga) ko'chiriladi; hozircha shu yerda turadi.
 */
export const SETTINGS = {
  /** Toshkent bo'ylab kuryer narxi, so'm */
  deliveryFee: 20000,
  courierHours: "10:00–20:00",
  pickupAddress: "Toshkent, Yunusobod tumani, Namuna ko’chasi, 12",
  pickupShort: "Yunusobod, Namuna ko’chasi, 12",
  pickupFrom: "11:00 dan",
  /** Tepadagi "Demo" yozuvi. Haqiqiy tovarlar kiritilgach o'chiriladi. */
  demoMode: true,
  phone: "+998 71 000 00 00",
  email: "salom@mubi.example",
  workHours: "Har kuni 10:00–21:00",
  maxQtyPerLine: 10,
  returnDays: 14,
} as const;

export const DISTRICTS = [
  "Bektemir", "Chilonzor", "Mirobod", "Mirzo Ulug’bek", "Olmazor", "Sergeli",
  "Shayxontohur", "Uchtepa", "Yakkasaroy", "Yangihayot", "Yashnobod", "Yunusobod",
] as const;
