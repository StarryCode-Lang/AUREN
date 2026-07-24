"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ROUTES: { href: string; label: string }[] = [
  { href: "/network", label: "Network" },
  { href: "/transit", label: "Transit" },
  { href: "/habitat", label: "Habitat" },
  { href: "/identity", label: "Identity" },
  { href: "/infrastructure", label: "Infrastructure" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="site-nav" aria-label="Primary">
      <Link href="/" className="brand" aria-label="AUREN home">
        AUREN
      </Link>
      <div className="nav-links">
        {ROUTES.map((r) => (
          <Link
            key={r.href}
            href={r.href}
            className={`nav-link${pathname === r.href ? " is-active" : ""}`}
          >
            {r.label}
          </Link>
        ))}
        <span className="nav-locale" aria-hidden="true">
          EN
        </span>
      </div>
    </nav>
  );
}
