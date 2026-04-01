import type { Metadata } from "next";
import "./globals.css";
import { ThemeLanguageProvider } from "@/lib/ThemeLanguageContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://mohamedshehata.com"),
  title: {
    default: "Mohamed Shehata | Arabic Calligraphy & Graphic Design — Brand Identity Expert",
    template: "%s | Mohamed Shehata Design",
  },
  description:
    "Mohamed Shehata is a graphic designer and Arabic calligrapher specializing in hand-crafted Arabic script, brand identity, logo design, and visual identity for businesses.",
  keywords: [
    "Mohamed Shehata","Arabic calligraphy","graphic designer Egypt",
    "brand identity designer","logo design Arabic","visual identity",
    "خط عربي","تصميم هوية بصرية","مصمم جرافيك","خطاط عربي",
    "Thuluth calligraphy","Diwani script","Arabic logo design",
  ],
  authors: [{ name: "Mohamed Shehata", url: "https://mohamedshehata.com" }],
  creator: "Mohamed Shehata",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mohamedshehata.com",
    siteName: "Mohamed Shehata | Arabic Calligrapher & Graphic Designer",
    title: "Mohamed Shehata | Arabic Calligraphy & Brand Identity Design",
    description: "Hand-crafted Arabic calligraphy meets modern graphic design. Brand identity & visual design for businesses.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Mohamed Shehata" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Shehata | Arabic Calligraphy & Brand Identity",
    description: "Hand-crafted Arabic calligraphy meets modern graphic design.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://mohamedshehata.com" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&family=Manrope:wght@200..800&family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Mohamed Shehata",
              url: "https://mohamedshehata.com",
              jobTitle: "Arabic Calligrapher & Graphic Designer",
              description: "Specialist in hand-crafted Arabic calligraphy, brand identity design, and visual identity for businesses.",
              knowsAbout: ["Arabic Calligraphy","Graphic Design","Brand Identity","Logo Design","Visual Identity","Thuluth Script","Diwani Script"],
              sameAs: [
                "https://www.instagram.com/mohamedshehata",
                "https://www.behance.net/mohamedshehata",
                "https://www.linkedin.com/in/mohamedshehata",
              ],
            }),
          }}
        />
      </head>
      <body className="bg-surface text-on-surface font-body antialiased">
        <ThemeLanguageProvider>
          {children}
        </ThemeLanguageProvider>
      </body>
    </html>
  );
}
