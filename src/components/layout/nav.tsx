"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { PRIMARY_NAV, SITE_ROUTES } from "@/lib/site-map";
import LangSwitch from "@/components/layout/lang-switch";
import { useMotionMode } from "@/components/motion/motion-mode";

export default function Nav() {
  const pathname = usePathname();
  const { lang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isHomeScrolled, setIsHomeScrolled] = useState(false);
  const motionMode = useMotionMode();
  const animateMenu = motionMode === "full";
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const update = () => setIsHomeScrolled(pathname === "/" && window.scrollY > 32);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  return (
    <nav className={`site-nav${pathname === "/" ? " is-home" : ""}${isHomeScrolled ? " is-elevated" : ""}`} aria-label={t(lang, "nav.primary")}>
      <Link href={SITE_ROUTES.home} className="brand" aria-label={t(lang, "nav.homeAria")}>
        AUREN
      </Link>
      <div className="nav-links nav-desktop-links">
        {PRIMARY_NAV.map((r) => (
          <Link
            key={r.href}
            href={r.href}
            className={`nav-link${isActive(r.href) ? " is-active" : ""}`}
          >
            {t(lang, r.key)}
          </Link>
        ))}
        <span className="nav-divider" aria-hidden="true" />
        <Link href={SITE_ROUTES.journey} className={`nav-utility${isActive(SITE_ROUTES.journey) ? " is-active" : ""}`}>
          {t(lang, "nav.bookTransit")}
        </Link>
        <Link href={SITE_ROUTES.myAuren} className={`nav-utility${isActive(SITE_ROUTES.myAuren) ? " is-active" : ""}`}>
          {t(lang, "nav.myAuren")}
        </Link>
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
            <Link key={r.href} href={r.href} className={`nav-mobile-link${isActive(r.href) ? " is-active" : ""}`}>{t(lang, r.key)}</Link>
          ))}
          <div className="nav-mobile-utility">
            <Link href={SITE_ROUTES.journey}>{t(lang, "nav.bookTransit")}</Link>
            <Link href={SITE_ROUTES.myAuren}>{t(lang, "nav.myAuren")}</Link>
            <LangSwitch />
          </div>
        </motion.div>
      ) : null}
      </AnimatePresence>
    </nav>
  );
}
