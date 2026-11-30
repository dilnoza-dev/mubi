import Link from "next/link";
import { t } from "@/i18n/uz";

export default function NotFound() {
  return (
    <div className="shell page">
      <div className="empty">
        <h1 className="page-title">{t.notFound.title}</h1>
        <p className="muted">{t.notFound.text}</p>
        <Link className="btn btn-primary" href="/katalog">{t.notFound.cta}</Link>
      </div>
    </div>
  );
}
