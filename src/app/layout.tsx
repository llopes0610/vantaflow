import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VantaFlow — Partner Program",
  description: "Compre uma vez e revenda sistemas digitais na sua cidade.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
