import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AUREN | Movement Without Boundaries",
  description:
    "AUREN is a personal brand foundation for advanced aerospace infrastructure, human mobility, and premium digital product design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
