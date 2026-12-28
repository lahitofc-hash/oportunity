import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#020617",
};

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/icon-light.png?v=3", type: "image/png" },
      { url: "/icon-dark.png?v=3", media: "(prefers-color-scheme: light)", type: "image/png" },
      { url: "/icon-light.png?v=3", media: "(prefers-color-scheme: dark)", type: "image/png" },
    ],
    shortcut: "/icon-light.png?v=3",
    apple: "/icon-dark.png?v=3",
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
  },
  twitter: {
    card: "summary_large_image",
    title: "OPORTUNITY | Tecnologia & Música",
    description:
      "Composições que conectam e criação de Linktrees, catálogos e mini-sites sob medida.",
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
