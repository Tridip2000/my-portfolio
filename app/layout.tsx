import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { profile, siteUrl } from "@/data/content";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const title = `${profile.name} · Tech lead, full-stack and Python`;
const description =
  "Tech lead at Evatril building stable, scalable systems with Node.js, Python, FastAPI, PostgreSQL, AWS and Next.js. Case studies and a live capacity planner.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "profile", images: ["/tridip.jpg"] },
  twitter: { card: "summary", title, description, images: ["/tridip.jpg"] },
};

export const viewport: Viewport = { themeColor: "#f3f5fc" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: profile.company, url: "https://www.evatril.com/" },
  url: siteUrl,
  sameAs: [profile.github, profile.linkedin].filter(Boolean),
  knowsAbout: ["Node.js", "Python", "FastAPI", "PostgreSQL", "Redis", "AWS", "Next.js", "React Native"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {children}
      </body>
    </html>
  );
}
