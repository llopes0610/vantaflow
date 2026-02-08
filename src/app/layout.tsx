import "./globals.css";
import type { Metadata } from "next";

const SITE_NAME = "VantaFlow — Partner Program";
const SITE_DESC =
  "Acesso vitalício para revender sistemas digitais na sua cidade. Painel do parceiro, kit de vendas e novos módulos adicionados ao longo do tempo.";
const SITE_URL = "https://vantaflow.com.br.com.br"; // ✅ troque pelo seu domínio
const OG_IMAGE = "/og.png"; // ✅ crie um /public/og.png (1200x630)

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: SITE_NAME,
    template: "%s | VantaFlow",
  },

  description: SITE_DESC,

  applicationName: "VantaFlow",
  category: "Business",
  keywords: [
    "revenda de software",
    "sistemas para revender",
    "saas white label",
    "sistema para barbearia",
    "sistema para assistência técnica",
    "empreender com sistemas",
    "renda recorrente",
    "painel do revendedor",
  ],

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    url: SITE_URL,
    title: SITE_NAME,
    description: SITE_DESC,
    siteName: "VantaFlow",
    locale: "pt_BR",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "VantaFlow — Partner Program",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESC,
    images: [OG_IMAGE],
  },

  icons: [
    { rel: "icon", url: "/favicon.ico" },
    { rel: "apple-touch-icon", url: "/apple-touch-icon.png" },
  ],

  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // JSON-LD (Google)
  const jsonLdOrg = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "VantaFlow",
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
  };

  const jsonLdWebsite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "VantaFlow",
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="pt-BR">
      <head>
        {/* theme color para mobile */}
        <meta name="theme-color" content="#060B1A" />

        {/* JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
        />
      </head>

      <body>{children}</body>
    </html>
  );
}
