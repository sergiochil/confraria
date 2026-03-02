import Link from "next/link";
import { PropertyCard } from "@/components/property-card";

const properties = [
  {
    id: 1,
    title: "Apartamento Vista Parque",
    location: "Bairro Córrego Grande · Florianópolis/SC",
    price: "R$ 1.180.000",
    techSummary: "3 quartos · 2 vagas · 112m² · condomínio com lazer completo",
    score: 91,
    highlights: ["Varanda gourmet", "Home office", "Perto de escolas"],
    lifestyle: "Ambiente calmo, sensação de refúgio urbano e ótima estrutura para rotina familiar.",
    reasons: [
      "Alinhado ao seu orçamento e objetivo de moradia de longo prazo",
      "Conforto interno e distribuição de planta compatíveis com sua rotina",
      "Localização equilibrada entre mobilidade, serviços e qualidade de vida",
    ],
  },
  {
    id: 2,
    title: "Cobertura Horizonte Norte",
    location: "João Paulo · Florianópolis/SC",
    price: "R$ 1.540.000",
    techSummary: "2 suítes · 2 vagas · 128m² · terraço com vista aberta",
    score: 78,
    highlights: ["Vista mar", "Condomínio boutique", "Acabamento premium"],
    lifestyle: "Perfil urbano com sofisticação e sensação de exclusividade para receber amigos.",
    reasons: [
      "Combina com seu desejo de conforto e imagem de produto premium",
      "Atende bem critérios de localização e praticidade",
      "Preço em faixa próxima ao ideal, com custo-benefício competitivo",
    ],
  },
  {
    id: 3,
    title: "Garden Essência Sul",
    location: "Campeche · Florianópolis/SC",
    price: "R$ 920.000",
    techSummary: "2 quartos · 1 vaga · 94m² · garden privativo",
    score: 69,
    highlights: ["Pet friendly", "Próximo à praia", "Condomínio enxuto"],
    lifestyle: "Energia mais descontraída, com foco em bem-estar e conexão com natureza.",
    reasons: [
      "Aderente ao seu momento de compra com boa liquidez",
      "Boa leitura de lifestyle, apesar de metragem um pouco abaixo do ideal",
      "Excelente potencial para valorização na região",
    ],
  },
];

export default function BuyerResultsPage() {
  return (
    <main className="container" style={{ padding: "2.5rem 0 3.5rem" }}>
      <div className="section-card" style={{ marginBottom: 16 }}>
        <p className="badge" style={{ background: "#dcfce7", color: "#166534" }}>Match engine ativo</p>
        <h1 style={{ margin: "10px 0 8px", fontSize: "clamp(1.6rem, 4vw, 2.4rem)" }}>Imóveis com maior aderência ao seu perfil</h1>
        <p style={{ margin: 0, color: "#4b5563" }}>
          Cruzamos orçamento, características técnicas, estilo de vida e intenção de compra para priorizar as melhores
          oportunidades.
        </p>
      </div>

      <div style={{ display: "grid", gap: 14 }}>
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>

      <div style={{ marginTop: 18, display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Link href="/" className="cta-btn ghost">Refazer meu perfil</Link>
        <Link href="#" className="cta-btn primary">Cadastrar este imóvel</Link>
      </div>
    </main>
  );
}
