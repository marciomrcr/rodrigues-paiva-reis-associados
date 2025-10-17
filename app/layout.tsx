import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rodriguespaivareisassociados.com.br"),
  title: "Rodrigues Paiva Reis & Associados - Escritório de Advocacia",
  description:
    "Escritório de advocacia especializado em Direito Previdenciário, Civil e Tributário. Atendimento personalizado com total discrição, privacidade e segurança jurídica em Belém - PA.",
  keywords: [
    "advocacia",
    "advogado",
    "direito previdenciário",
    "direito civil",
    "direito tributário",
    "regularização fundiária",
    "belém",
    "pará",
    "aposentadoria",
    "divórcio",
    "pensão alimentícia",
    "planejamento tributário",
  ],
  authors: [{ name: "Rodrigues Paiva Reis & Associados" }],
  creator: "Rodrigues Paiva Reis & Associados",
  publisher: "Rodrigues Paiva Reis & Associados",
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
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://rodriguespaivareisassociados.com.br",
    siteName: "Rodrigues Paiva Reis & Associados",
    title: "Rodrigues Paiva Reis & Associados - Escritório de Advocacia",
    description:
      "Escritório de advocacia especializado em Direito Previdenciário, Civil e Tributário. Atendimento personalizado com total discrição, privacidade e segurança jurídica.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rodrigues Paiva Reis & Associados - Escritório de Advocacia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rodrigues Paiva Reis & Associados - Escritório de Advocacia",
    description:
      "Escritório de advocacia especializado em Direito Previdenciário, Civil e Tributário.",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <meta name="theme-color" content="#0A2540" />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-white text-gray-900`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
