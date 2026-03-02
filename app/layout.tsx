import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Confraria Imóveis | Match inteligente",
  description:
    "Plataforma de busca imobiliária orientada por estilo de vida, intenção de uso e aderência de perfil.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
