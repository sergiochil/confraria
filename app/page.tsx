import Link from "next/link";

const problemPoints = [
  "Compradores gastam semanas navegando em centenas de anúncios com baixa relevância.",
  "Filtros tradicionais capturam metragem e preço, mas ignoram intenção de compra.",
  "A busca manual gera frustração, baixa conversão e desperdício de tempo para todos os lados.",
];

const differentiators = [
  "Critérios objetivos (preço, localização, tipologia e estrutura)",
  "Preferências práticas (rotina, mobilidade, necessidades familiares)",
  "Critérios subjetivos (sensação, conforto percebido e estilo de vida)",
  "Intenção de uso (morar agora, investir, segunda residência ou transição)",
];

export default function HomePage() {
  return (
    <main>
      <section className="container" style={{ padding: "4rem 0 3rem" }}>
        <p className="badge" style={{ background: "#eef2ff", color: "#3730a3" }}>Busca imobiliária com leitura de perfil</p>
        <h1 style={{ fontSize: "clamp(2rem, 6vw, 3.6rem)", lineHeight: 1.05, maxWidth: 900, margin: "1rem 0" }}>
          Encontre o imóvel que combina com sua vida, não apenas com seus filtros
        </h1>
        <p style={{ maxWidth: 760, color: "#4b5563", fontSize: "1.1rem", marginBottom: "1.6rem" }}>
          Uma nova forma de buscar imóveis: o comprador descreve desejos, estilo de vida e intenção de uso, e o
          sistema encontra as opções com maior aderência.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
          <Link href="/buyer/results" className="cta-btn primary">Ver imóveis compatíveis</Link>
          <Link href="#cta-final" className="cta-btn ghost">Cadastrar este imóvel</Link>
        </div>
        <p style={{ margin: 0, color: "#6b7280" }}>
          Analisando aderência entre orçamento, características, estilo de vida e intenção de compra.
        </p>
      </section>

      <section className="container" style={{ paddingBottom: "1.2rem" }}>
        <div className="section-card" style={{ borderLeft: "4px solid #4f46e5" }}>
          <h2 style={{ marginTop: 0, fontSize: 28 }}>O problema do modelo atual</h2>
          <div style={{ display: "grid", gap: 10 }}>
            {problemPoints.map((point) => (
              <p key={point} style={{ margin: 0, color: "#374151" }}>
                • {point}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "1.2rem 0" }}>
        <h2 style={{ fontSize: 28, marginBottom: 12 }}>Como funciona</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
          {[
            "1. O comprador responde um quiz rápido para revelar contexto e intenção real.",
            "2. Cada imóvel é classificado em critérios técnicos + perfil de lifestyle.",
            "3. O algoritmo prioriza os melhores matches e explica os motivos da aderência.",
          ].map((item) => (
            <div key={item} className="section-card">
              <p style={{ margin: 0, color: "#1f2937", lineHeight: 1.5 }}>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container" style={{ padding: "1.2rem 0" }}>
        <h2 style={{ fontSize: 28, marginBottom: 12 }}>Diferencial competitivo</h2>
        <div className="section-card">
          <div style={{ display: "grid", gap: 10 }}>
            {differentiators.map((item) => (
              <p key={item} style={{ margin: 0 }}>✓ {item}</p>
            ))}
          </div>
          <p style={{ marginBottom: 0, marginTop: 14, color: "#4b5563" }}>
            Potencial de mercado: menos atrito na jornada do comprador, melhor eficiência para corretores e maior taxa
            de conversão para plataformas e incorporadoras.
          </p>
        </div>
      </section>

      <section id="cta-final" className="container" style={{ padding: "1.2rem 0 4rem" }}>
        <div className="section-card" style={{ background: "linear-gradient(120deg, #312e81 0%, #1d4ed8 100%)", color: "white" }}>
          <h2 style={{ marginTop: 0, fontSize: 30 }}>Pronto para testar a busca inteligente?</h2>
          <p style={{ maxWidth: 700, color: "#e0e7ff" }}>
            Descubra seu perfil, compare aderência real dos imóveis e apresente recomendações mais convincentes para
            clientes e investidores.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/buyer/results" className="cta-btn ghost">Descobrir meu perfil de busca</Link>
            <Link href="#" className="cta-btn" style={{ background: "#22c55e", color: "#052e16" }}>
              Adicionar imóvel à base inteligente
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
