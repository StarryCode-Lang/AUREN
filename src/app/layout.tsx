import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { LangProvider } from "@/components/providers/language-provider";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import SkipLink from "@/components/layout/skip-link";
import FadeReveal from "@/components/motion/fade-reveal";
import PageTransition from "@/components/motion/page-transition";
import { MotionModeProvider } from "@/components/providers/motion-provider";
import LunarBackdrop from "@/components/motion/lunar-backdrop";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { JourneyProvider } from "@/components/providers/journey-provider";
import RouteGuide from "@/components/ai/route-guide";
import "./globals.css";
import { activeSystem, aurenConfig } from "@/lib/auren-config";

const inter = Inter({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://auren-foundation-demo.roberfan.chatgpt.site";
const languageBootstrap = `
(() => {
  const root = document.documentElement;
  root.dataset.langReady = "false";
  try {
    const requested = new URLSearchParams(location.search).get("lang");
    const stored = localStorage.getItem("auren-lang");
    const browser = navigator.language.toLowerCase();
    const lang = requested === "en" || requested === "zh" || requested === "zh-CN"
      ? (requested === "en" ? "en" : "zh")
      : (stored === "en" || stored === "zh" ? stored : (browser.startsWith("zh") ? "zh" : "en"));
    root.dataset.lang = lang;
    root.lang = lang === "zh" ? "zh-CN" : "en";
  } catch {
    root.dataset.lang = "zh";
  }
  window.setTimeout(() => {
    if (root.dataset.langReady === "false") root.dataset.langReady = "true";
  }, 1500);
})();
`;
const themeBootstrap = `
(() => {
  try {
    const saved = localStorage.getItem("auren-theme");
    const mode = saved === "day" || saved === "night" ? saved : "system";
    const theme = mode === "system"
      ? (matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "day")
      : mode;
    const root = document.documentElement;
    root.dataset.themeMode = mode;
    root.dataset.theme = theme;
    root.style.colorScheme = theme === "night" ? "dark" : "light";
  } catch {}
})();
`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `AUREN — ${activeSystem.name}`,
  description:
    "AUREN connects exploration history, current missions, and future Earth–Moon service concepts through an immersive lunar experience.",
  openGraph: {
    title: "AUREN — Lunar System 2.0 RC",
    description:
      "An immersive, clearly labeled concept for future Earth–Moon movement, services, and shared infrastructure.",
    type: "website",
  },
  icons: {
    icon: "/assets/brand/favicon.svg",
    shortcut: "/assets/brand/favicon.svg",
    apple: "/assets/brand/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "./",
    languages: {
      "zh-CN": "./?lang=zh-CN",
      en: "./?lang=en",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F5F2" },
    { media: "(prefers-color-scheme: dark)", color: "#111316" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={inter.variable}
      data-scroll-behavior="smooth"
      data-motion-mode="static"
      data-theme="day"
      data-theme-mode="system"
      data-concept-mode={aurenConfig.conceptMode ? "true" : "false"}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: languageBootstrap }} />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>
        <ThemeProvider>
          <MotionModeProvider>
            <LunarBackdrop />
            <LangProvider>
              <JourneyProvider>
                <SkipLink />
                <Nav />
                <main id="main-content" className="site-main" tabIndex={-1}><RouteGuide /><PageTransition>{children}</PageTransition></main>
                <Footer />
                <FadeReveal />
              </JourneyProvider>
            </LangProvider>
          </MotionModeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
