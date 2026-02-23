import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p>
          Demo project for ClickFunnels native opt-in integrations. Not legal advice.
        </p>
        <div>
          <Link href="/privacy">Privacy</Link>
          <span aria-hidden="true"> | </span>
          <Link href="/imprint">Imprint</Link>
        </div>
      </div>
    </footer>
  );
}
