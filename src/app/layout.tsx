import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { LangProvider } from "@/hooks/use-lang";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import FadeReveal from "@/components/motion/fade-reveal";
import PageTransition from "@/components/motion/page-transition";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AUREN | Movement Without Boundaries",
  description:
    "AUREN is civil infrastructure for human interworld mobility: scheduled transit, long-duration habitat, and a neutral identity layer across Earth and lunar space.",
  other: { "theme-color": "#F7F5F2" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <LangProvider>
          <Nav />
          <main className="site-main"><PageTransition>{children}</PageTransition></main>
          <Footer />
          <FadeReveal />
        </LangProvider>
      </body>
    </html>
  );
}
