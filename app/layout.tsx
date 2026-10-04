import type { Metadata } from "next";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Newsreader({
  subsets: ["latin"],
  variable: "--font-body",
  style: ["normal", "italic"],
  adjustFontFallback: false,
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tridip Maharana · Tech lead, full-stack and DevOps",
  description:
    "Portfolio of Tridip Maharana: tech lead at Evatril building scalable Node.js, Python, AWS, Next.js and React Native systems.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
