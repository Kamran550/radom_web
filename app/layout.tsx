import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  // Əsas məlumatlar (canonical və hreflang hər səhifədə ayrıca təyin olunur)
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Radom International University (RIU) | Study in Radom, Poland",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Official website of Radom International University (RIU) in Radom, Poland: bachelor's, master's and PhD programs in engineering, IT, aviation, law, business and health.",
  applicationName: SITE_NAME,

  // Müəllif və yaradıcı
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Open Graph (Facebook, LinkedIn, etc.)
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    images: [
      {
        url: "/images/RADOM-logo-dark.png",
        width: 1024,
        height: 1024,
        alt: SITE_NAME,
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    images: ["/images/RADOM-logo-dark.png"],
  },

  // Verification - Domain ilə verification edilib, kod lazım deyil

  // Category
  category: "education",

};

// <html>/<body> [locale]/layout.tsx-də render olunur ki, lang atributu dilə uyğun olsun
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
