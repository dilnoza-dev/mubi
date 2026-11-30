/**
 * Saytning to'liq manzili (sitemap, ijtimoiy tarmoq ulashish uchun).
 * Vercel'da avtomatik aniqlanadi; o'z domeningiz ulangach NEXT_PUBLIC_SITE_URL ni belgilang.
 */
export function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}
