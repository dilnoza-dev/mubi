import Link from "next/link";
import { t } from "@/i18n/uz";
import { formatSum } from "@/lib/format";
import { SETTINGS } from "@/lib/settings";
import { Icon } from "./Icons";

export function DemoStrip() {
  if (!SETTINGS.demoMode) return null;
  return (
    <div className="demo-strip">
      <div className="shell"><b>{t.demo.label}</b><span>{t.demo.text}</span></div>
    </div>
  );
}

export function Perks() {
  return (
    <section className="shell" aria-label={t.home.perksLabel}>
      <div className="perks">
        <div className="perk"><Icon name="truck" /><b>{t.perks.courierTitle(formatSum(SETTINGS.deliveryFee))}</b><p>{t.perks.courierText}</p></div>
        <div className="perk"><Icon name="store" /><b>{t.perks.pickupTitle}</b><p>{t.perks.pickupText}</p></div>
        <div className="perk"><Icon name="back" /><b>{t.perks.returnTitle(SETTINGS.returnDays)}</b><p>{t.perks.returnText}</p></div>
        <div className="perk"><Icon name="cash" /><b>{t.perks.payTitle}</b><p>{t.perks.payText}</p></div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell foot-in">
        <div className="foot-brand">
          <Link className="logo" href="/">MUBI</Link>
          <p>{t.site.tagline}. Toshkent.</p>
        </div>
        <div>
          <h3>{t.nav.sections}</h3>
          <ul>
            <li><Link href="/katalog/ayollar">{t.nav.women}</Link></li>
            <li><Link href="/katalog/erkaklar">{t.nav.men}</Link></li>
            <li><Link href="/katalog/aksessuarlar">{t.nav.accessories}</Link></li>
            <li><Link href="/chegirmalar">{t.nav.sale}</Link></li>
          </ul>
        </div>
        <div>
          <h3>{t.footer.customers}</h3>
          <ul>
            <li>{t.footer.courier(formatSum(SETTINGS.deliveryFee))}</li>
            <li>{t.footer.pickup}</li>
            <li>{t.footer.returns(SETTINGS.returnDays)}</li>
            <li>{t.footer.payment}</li>
          </ul>
        </div>
        <div>
          <h3>{SETTINGS.demoMode ? t.footer.contactDemo : t.footer.contact}</h3>
          <ul>
            <li>{SETTINGS.phone}</li>
            <li>{SETTINGS.email}</li>
            <li>{SETTINGS.pickupAddress}</li>
            <li>{SETTINGS.workHours}</li>
          </ul>
        </div>
      </div>
      <div className="shell">
        <div className="foot-bottom"><span>{t.footer.copyright}</span><span>{t.footer.photos}</span></div>
      </div>
    </footer>
  );
}
