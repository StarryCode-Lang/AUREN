"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import LangSwitch from "@/components/layout/lang-switch";

const ROUTE_KEYS: { href: string; key: string }[] = [
  { href: "/network", key: "nav.network" },
  { href: "/transit", key: "nav.transit" },
  { href: "/habitat", key: "nav.habitat" },
  { href: "/identity", key: "nav.identity" },
  { href: "/infrastructure", key: "nav.infrastructure" },
  { href: "/journal", key: "nav.journal" },
  { href: "/about", key: "nav.about" },
];

export default function Nav() {
  const pathname = usePathname();
  const { lang } = useLang();
  return (
    <nav className="site-nav" aria-label={t(lang, "nav.primary")}>
      <Link href="/" className="brand" aria-label={t(lang, "nav.homeAria")}>
        AUREN
      </Link>
      <div className="nav-links">
        {ROUTE_KEYS.map((r) => (
          <Link
            key={r.href}
            href={r.href}
            className={`nav-link${pathname === r.href ? " is-active" : ""}`}
          >
            {t(lang, r.key)}
          </Link>
        ))}
        <LangSwitch />
      </div>
    </nav>
  );
}
