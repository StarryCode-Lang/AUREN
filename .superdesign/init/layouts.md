# Shared layout code

## `src/app/layout.tsx` — Root layout

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { LangProvider } from "@/hooks/use-lang";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import FadeReveal from "@/components/motion/fade-reveal";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["200", "300", "400", "500"], variable: "--font-inter", display: "swap" });
export const metadata: Metadata = { title: "AUREN | Movement Without Boundaries", description: "AUREN is civil infrastructure for human interworld mobility: scheduled transit, long-duration habitat, and a neutral identity layer across Earth and lunar space.", other: { "theme-color": "#F7F5F2" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className={inter.variable} data-scroll-behavior="smooth"><body><LangProvider><Nav /><main className="site-main">{children}</main><Footer /><FadeReveal /></LangProvider></body></html>; }
```

## `src/components/layout/nav.tsx` — Global navigation

```tsx
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { PRIMARY_NAV, SITE_ROUTES } from "@/lib/site-map";
import LangSwitch from "@/components/layout/lang-switch";

export default function Nav() {
  const pathname = usePathname(); const { lang } = useLang(); const [menuOpen, setMenuOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  useEffect(() => { setMenuOpen(false); }, [pathname]);
  return <nav className="site-nav" aria-label={t(lang, "nav.primary")}><Link href={SITE_ROUTES.home} className="brand" aria-label={t(lang, "nav.homeAria")}>AUREN</Link><div className="nav-links nav-desktop-links">{PRIMARY_NAV.map((r) => <Link key={r.href} href={r.href} className={`nav-link${isActive(r.href) ? " is-active" : ""}`}>{t(lang, r.key)}</Link>)}<span className="nav-divider" aria-hidden="true" /><Link href={SITE_ROUTES.journey} className={`nav-utility${isActive(SITE_ROUTES.journey) ? " is-active" : ""}`}>{t(lang, "nav.bookTransit")}</Link><Link href={SITE_ROUTES.myAuren} className={`nav-utility${isActive(SITE_ROUTES.myAuren) ? " is-active" : ""}`}>{t(lang, "nav.myAuren")}</Link><LangSwitch /></div><button className="nav-menu-button" type="button" aria-expanded={menuOpen} aria-controls="auren-mobile-nav" aria-label={t(lang, menuOpen ? "nav.closeMenu" : "nav.openMenu")} onClick={() => setMenuOpen((open) => !open)}><span /><span /></button>{menuOpen ? <div className="nav-mobile-panel" id="auren-mobile-nav">{PRIMARY_NAV.map((r) => <Link key={r.href} href={r.href} className={`nav-mobile-link${isActive(r.href) ? " is-active" : ""}`}>{t(lang, r.key)}</Link>)}<div className="nav-mobile-utility"><Link href={SITE_ROUTES.journey}>{t(lang, "nav.bookTransit")}</Link><Link href={SITE_ROUTES.myAuren}>{t(lang, "nav.myAuren")}</Link><LangSwitch /></div></div> : null}</nav>;
}
```

## `src/components/layout/footer.tsx` — Footer

```tsx
"use client";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
export default function Footer() { const { lang } = useLang(); return <footer className="site-footer"><span>{t(lang, "footer.est")}</span><span className="footer-status">{t(lang, "footer.sim")}<span className="status-dot" aria-hidden="true" /></span></footer>; }
```
