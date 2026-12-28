import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#020617",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://oportunity.vercel.app"),
  icons: {
    icon: [
      { url: "/icon.svg?v=5", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg?v=5",
    apple: "/icon-dark.png",
  },
  title: "OPORTUNITY | Tecnologia & Música",
  description:
    "Composições que conectam e criação de Linktrees, catálogos e mini-sites sob medida. Do papel ao palco, da ideia à tela.",
  openGraph: {
    title: "OPORTUNITY | Tecnologia & Música",
    description:
      "Composições que conectam e criação de Linktrees, catálogos e mini-sites sob medida.",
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
    title: "OPORTUNITY | Tecnologia & Música",
    description:
      "Composições que conectam e criação de Linktrees, catálogos e mini-sites sob medida.",
    images: ["/og-image.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="antialiased bg-slate-950 text-white"
        style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
