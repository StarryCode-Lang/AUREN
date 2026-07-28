import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { LangProvider } from "@/hooks/use-lang";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import SkipLink from "@/components/layout/skip-link";
import FadeReveal from "@/components/motion/fade-reveal";
import PageTransition from "@/components/motion/page-transition";
import { MotionModeProvider } from "@/components/motion/motion-mode";
import LunarBackdrop from "@/components/motion/lunar-backdrop";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://auren-foundation-demo.roberfan.chatgpt.site";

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
  robots: { index: true, follow: true },
  alternates: {
    canonical: "./",
    languages: {
      "zh-CN": "./?lang=zh-CN",
      en: "./?lang=en",
    },
  },
  other: { "theme-color": "#F7F5F2" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={inter.variable} data-scroll-behavior="smooth" data-motion-mode="static">
      <body>
        <MotionModeProvider>
          <LunarBackdrop />
          <LangProvider>
            <SkipLink />
            <Nav />
            <main id="main-content" className="site-main" tabIndex={-1}><PageTransition>{children}</PageTransition></main>
            <Footer />
            <FadeReveal />
          </LangProvider>
        </MotionModeProvider>
      </body>
    </html>
  );
}
