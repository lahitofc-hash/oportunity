import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://suaoportunity.vercel.app";

export const viewport: Viewport = {
  themeColor: "#000000",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: "OPORTUNITY | Soluções Digitais, Música Autoral & Jingles",
  description:
    "Criação de sites, páginas na bio profissionais e catálogos interativos sob medida, além de músicas autorais, jingles e trilhas sob encomenda para empresas e artistas.",
  keywords: [
    "OPORTUNITY",
    "criação de sites",
    "página na bio profissional",
    "link na bio",
    "hub de links",
    "planilhas sob medida",
    "Google Apps Script",
    "automação de planilhas",
    "catálogo digital",
    "catálogo para corretor",
    "jingle sob encomenda",
    "jingle para empresa",
    "música autoral",
    "identidade sonora",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg?v=5", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg?v=5",
    apple: "/icon-dark.png",
  },
  openGraph: {
    title: "OPORTUNITY | Soluções Digitais, Música Autoral & Jingles",
    description:
      "Sites, páginas na bio e catálogos sob medida + criação de músicas autorais e jingles para marcas e artistas.",
    url: SITE_URL,
    siteName: "OPORTUNITY",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/og-image.jpeg",
        width: 1024,
        height: 1024,
        alt: "OPORTUNITY | Tecnologia & Música",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OPORTUNITY | Soluções Digitais, Música Autoral & Jingles",
    description:
      "Sites, páginas na bio e catálogos sob medida + criação de músicas autorais e jingles para marcas e artistas.",
    images: ["/og-image.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "OPORTUNITY",
  url: SITE_URL,
  logo: `${SITE_URL}/logo-oportunity.png`,
  image: `${SITE_URL}/og-image.jpeg`,
  description:
    "Criação de sites, páginas na bio profissionais e catálogos interativos sob medida, e composição de músicas autorais, jingles e trilhas sob encomenda.",
  areaServed: "BR",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços OPORTUNITY",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Sites, Páginas na Bio, Catálogos Interativos, Planilhas e Scripts sob Medida",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Músicas Autorais, Jingles e Trilhas sob Encomenda",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("oportunity_theme");document.documentElement.dataset.theme=(t==="light"||t==="dark")?t:"dark";}catch(e){document.documentElement.dataset.theme="dark";}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="antialiased bg-black text-white"
        style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
