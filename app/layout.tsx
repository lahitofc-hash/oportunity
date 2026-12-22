import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const viewport: Viewport = {
  themeColor: "#020617",
};

export const metadata: Metadata = {
  title: "L✦A HIT | Música & Soluções Digitais",
  description:
    "Composições que conectam e criação de Linktrees, catálogos e mini-sites sob medida. Do papel ao palco, da ideia à tela.",
  openGraph: {
    title: "L✦A HIT | Música & Soluções Digitais",
    description:
      "Composições que conectam e criação de Linktrees, catálogos e mini-sites sob medida.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "L✦A HIT | Música & Soluções Digitais",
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
    <html lang="pt-BR" className={jakarta.variable}>
      <body className={`${jakarta.className} antialiased bg-slate-950 text-white`}>
        {children}
      </body>
    </html>
  );
}