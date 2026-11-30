import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { Perks } from "@/components/SiteChrome";
import { CATEGORIES } from "@/data/categories";
import { t } from "@/i18n/uz";
import { getOnSale, getPopular, getProducts } from "@/lib/catalog";
import { discountPercent } from "@/lib/format";
import { SETTINGS } from "@/lib/settings";

export default async function HomePage() {
  const [all, popular, sale] = await Promise.all([getProducts(), getPopular(4), getOnSale()]);
  const maxPct = Math.max(0, ...sale.map(discountPercent));
  const count = (key: string) => all.filter((p) => p.category === key).length;

  return (
    <>
      <section className="hero">
        <div className="shell hero-in">
          <div className="hero-copy">
            <p className="eyebrow">{t.home.eyebrow}</p>
            <h1>{t.home.title}</h1>
            <p className="lead">{t.home.lead}</p>
            <div className="hero-cta">
              <Link className="btn btn-primary" href="/katalog">{t.home.cta}</Link>
              <Link className="btn btn-ghost" href="/chegirmalar">{t.home.ctaSale}</Link>
            </div>
            <dl className="hero-facts">
              <div><dt>{all.length}</dt><dd>{t.home.factProducts}</dd></div>
              <div><dt>1 kun</dt><dd>{t.home.factDelivery}</dd></div>
              <div><dt>{SETTINGS.returnDays} kun</dt><dd>{t.home.factReturn}</dd></div>
            </dl>
          </div>
          <div className="hero-art">
            <Link href="/mahsulot/parka">
              <div className="stage">
                <Image className="ph" src="/img/w-parka-zaytun.webp" alt="Parka, zaytun rang" fill priority sizes="(max-width: 760px) 50vw, 320px" />
                <span className="hero-tag">{t.home.newTag}</span>
              </div>
            </Link>
            <Link href="/mahsulot/oksford-koylak?rang=kok">
              <div className="stage">
                <Image className="ph" src="/img/m-koylak-kok.webp" alt="Oksford ko’ylak, to’q ko’k rang" fill priority sizes="(max-width: 760px) 50vw, 320px" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section shell" aria-labelledby="h-cats">
        <div className="sec-head"><h2 id="h-cats">{t.home.categories}</h2><Link href="/katalog">{t.home.allProducts}</Link></div>
        <div className="cats">
          {CATEGORIES.map((c) => (
            <Link key={c.key} className="cat-card" href={`/katalog/${c.key}`}>
              <div className="stage"><Image className="ph" src={c.image} alt="" fill sizes="(max-width: 760px) 33vw, 400px" /></div>
              <div className="cat-label"><span>{c.name}</span><small>{count(c.key)} ta mahsulot</small></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section shell" aria-labelledby="h-pop">
        <div className="sec-head"><h2 id="h-pop">{t.home.popular}</h2><Link href="/katalog">{t.home.seeAll}</Link></div>
        <div className="grid-4">{popular.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      {sale.length > 0 && (
        <section className="promo" aria-labelledby="h-promo">
          <div className="shell promo-in">
            <div className="promo-copy">
              <p className="eyebrow">{t.home.promoEyebrow}</p>
              <h2 id="h-promo">{t.home.promoTitle(maxPct)}</h2>
              <p className="muted">{t.home.promoText}</p>
              <Link className="btn btn-ghost" href="/chegirmalar">{t.home.promoCta}</Link>
            </div>
            <div className="grid-4">{sale.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}</div>
          </div>
        </section>
      )}

      <Perks />
    </>
  );
}
