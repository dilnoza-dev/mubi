# Mubi — onlayn do'kon

Erkaklar va ayollar uchun kiyim, poyabzal va aksessuarlar do'koni. Hozircha **sinov versiyasi**:
mahsulotlar namunaviy, buyurtmalar hech qayerga yuborilmaydi.

## Texnologiyalar

- [Next.js 16](https://nextjs.org) (App Router, Cache Components), React 19, TypeScript
- Keyingi bosqichlarda: Supabase (ma'lumotlar bazasi, fotolar, admin kirishi), Vercel (hosting), Telegram bot

## Ishga tushirish

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

## Tuzilma

```
src/app/            sahifalar: / , /katalog, /katalog/[bolim], /chegirmalar,
                    /mahsulot/[slug], /savatcha, /buyurtma, /buyurtma/tasdiq
src/app/buyurtma/actions.ts   buyurtmani tekshiruvchi server action
src/components/     UI komponentlari
src/data/           namunaviy katalog (2-bosqichda Supabase'ga ko'chadi)
src/lib/            katalog, filtrlar, savatcha, sozlamalar, formatlash
src/i18n/uz.ts      barcha interfeys matnlari (rus tili shu tuzilishda qo'shiladi)
public/img/         mahsulot fotolari (Unsplash, bepul litsenziya)
```

## Reja

1. ✅ Next.js loyihasi: katalog, filtrlar, mahsulot sahifasi, savatcha, buyurtma formasi
2. Supabase: mahsulotlar va qoldiq jadvallari, buyurtmalarni saqlash
3. Admin panel: mahsulotlar, buyurtmalar (5 holat), sozlamalar
4. Yangi buyurtma haqida Telegram guruhga xabar
5. Vercel'ga joylash, huquqiy sahifalar, Vercel Analytics

Keyinroq: Click/Payme (YaTT ochilgach), domen, rus tili.
