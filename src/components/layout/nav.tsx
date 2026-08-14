"use client";

import Link from "@/components/ui/static-link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import { PRIMARY_NAV, SITE_ROUTES } from "@/lib/site-map";
import LangSwitch from "@/components/layout/lang-switch";
import ThemeSwitch from "@/components/layout/theme-switch";
import SpatialMotionSwitch from "@/components/motion/spatial-motion-switch";
import { useMotionMode } from "@/components/providers/motion-provider";
import BrandMark from "@/components/ui/brand-mark";

export default function Nav() {
  const pathname = usePathname();
  const { lang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const motionMode = useMotionMode();
  const animateMenu = motionMode === "full";
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <nav className={`site-nav${scrolled ? " is-scrolled" : ""}`} data-lang={lang} aria-label={t(lang, "nav.primary")}>
      <Link href={SITE_ROUTES.home} className="brand" aria-label={t(lang, "nav.homeAria")} aria-current={pathname === SITE_ROUTES.home ? "page" : undefined}>
        <BrandMark kind="wordmark" language={lang} />
      </Link>
      <div className="nav-links nav-desktop-links">
        {PRIMARY_NAV.map((r) => (
          <Link
            key={r.href}
            href={r.href}
            prefetch={false}
            className={`nav-link${isActive(r.href) ? " is-active" : ""}`}
            aria-current={isActive(r.href) ? "page" : undefined}
          >
            {t(lang, r.key)}
          </Link>
        ))}
        <span className="nav-divider" aria-hidden="true" />
        <Link href={SITE_ROUTES.journey} prefetch={false} className={`nav-utility${isActive(SITE_ROUTES.journey) ? " is-active" : ""}`} aria-current={isActive(SITE_ROUTES.journey) ? "page" : undefined}>
          {t(lang, "nav.bookTransit")}
        </Link>
        <Link href={SITE_ROUTES.myAuren} prefetch={false} className={`nav-utility${isActive(SITE_ROUTES.myAuren) ? " is-active" : ""}`} aria-current={isActive(SITE_ROUTES.myAuren) ? "page" : undefined}>
          {t(lang, "nav.myAuren")}
        </Link>
        <ThemeSwitch />
        <LangSwitch />
      </div>
      <button className="nav-menu-button" type="button" aria-expanded={menuOpen} aria-controls="auren-mobile-nav" aria-label={t(lang, menuOpen ? "nav.closeMenu" : "nav.openMenu")} onClick={() => setMenuOpen((open) => !open)}>
        <span />
        <span />
      </button>
      <AnimatePresence initial={false}>
      {menuOpen ? (
        <motion.div
          className="nav-mobile-panel"
          id="auren-mobile-nav"
          initial={animateMenu ? { opacity: 0, y: -8 } : false}
          animate={{ opacity: 1, y: 0 }}
          exit={animateMenu ? { opacity: 0, y: -8 } : undefined}
          transition={{ duration: animateMenu ? 0.24 : 0, ease: [0.22, 1, 0.36, 1] }}
        >
          {PRIMARY_NAV.map((r) => (
            <Link key={r.href} href={r.href} prefetch={false} className={`nav-mobile-link${isActive(r.href) ? " is-active" : ""}`}>{t(lang, r.key)}</Link>
          ))}
          <div className="nav-mobile-utility">
            <Link href={SITE_ROUTES.journey} prefetch={false}>{t(lang, "nav.bookTransit")}</Link>
            <Link href={SITE_ROUTES.myAuren} prefetch={false}>{t(lang, "nav.myAuren")}</Link>
            <ThemeSwitch />
            <SpatialMotionSwitch />
            <LangSwitch />
          </div>
        </motion.div>
      ) : null}
      </AnimatePresence>
    </nav>
  );
}
