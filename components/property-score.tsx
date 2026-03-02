type PropertyScoreProps = {
  score: number;
};

const scoreLabels = [
  { min: 85, level: "Excelente match", summary: "Alta aderência ao seu perfil" },
  { min: 70, level: "Bom match", summary: "Boa combinação entre orçamento, conforto e estilo de vida" },
  { min: 0, level: "Match razoável", summary: "Aderência parcial, com pontos de atenção" },
];

export function PropertyScore({ score }: PropertyScoreProps) {
  const rank = scoreLabels.find((item) => score >= item.min) ?? scoreLabels[2];

  return (
    <div className="section-card" style={{ minWidth: 220 }}>
      <p style={{ margin: 0, fontSize: 12, color: "#6b7280", fontWeight: 700, textTransform: "uppercase" }}>Score de match</p>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6, margin: "4px 0" }}>
        <strong style={{ fontSize: 36, lineHeight: 1, color: "#312e81" }}>{score}</strong>
        <span style={{ color: "#6b7280", fontWeight: 600 }}>/100</span>
      </div>
      <span className="badge" style={{ background: "#e0e7ff", color: "#312e81", marginBottom: 10 }}>{rank.level}</span>
      <div style={{ height: 8, borderRadius: 999, background: "#e5e7eb", overflow: "hidden", marginBottom: 10 }}>
        <div
          style={{
            width: `${score}%`,
            height: "100%",
            background: "linear-gradient(90deg, #4f46e5 0%, #06b6d4 100%)",
          }}
        />
      </div>
      <p style={{ margin: 0, color: "#374151", fontSize: 14 }}>{rank.summary}</p>
    </div>
  );
}
