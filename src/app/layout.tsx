import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { LangProvider } from "@/hooks/use-lang";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import SkipLink from "@/components/layout/skip-link";
import FadeReveal from "@/components/motion/fade-reveal";
import PageTransition from "@/components/motion/page-transition";
import { MotionModeProvider } from "@/components/motion/motion-mode";
import LunarBackdrop from "@/components/motion/lunar-backdrop";
import { ThemeProvider } from "@/components/theme/theme-provider";
import RouteGuide from "@/components/ai/route-guide";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://auren-foundation-demo.roberfan.chatgpt.site";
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
  title: "AUREN — Lunar System 1.0",
  description:
    "AUREN connects exploration history, current missions, and future Earth–Moon service concepts through an immersive lunar experience.",
  openGraph: {
    title: "AUREN — Lunar System 1.0",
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
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>
        <ThemeProvider>
          <MotionModeProvider>
            <LunarBackdrop />
            <LangProvider>
              <SkipLink />
              <Nav />
              <main id="main-content" className="site-main" tabIndex={-1}><RouteGuide /><PageTransition>{children}</PageTransition></main>
              <Footer />
              <FadeReveal />
            </LangProvider>
          </MotionModeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
