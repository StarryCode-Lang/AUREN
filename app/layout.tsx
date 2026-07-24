import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Nav from "@/components/site/nav";
import Footer from "@/components/site/footer";
import FadeReveal from "@/components/site/fade-reveal";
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
    <html lang="en" className={inter.variable}>
      <body>
        <Nav />
        <main className="site-main">{children}</main>
        <Footer />
        <FadeReveal />
      </body>
    </html>
  );
}
