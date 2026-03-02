import { PropertyScore } from "./property-score";

type Property = {
  id: number;
  title: string;
  location: string;
  price: string;
  techSummary: string;
  score: number;
  highlights: string[];
  lifestyle: string;
  reasons: string[];
};

export function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="section-card" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 16 }}>
      <div>
        <p className="badge" style={{ background: "#ecfeff", color: "#0e7490", margin: 0 }}>Matching inteligente</p>
        <h3 style={{ margin: "10px 0 4px", fontSize: 24 }}>{property.title}</h3>
        <p style={{ margin: "0 0 14px", color: "#4b5563" }}>{property.location}</p>

        <p style={{ margin: 0, fontSize: 32, color: "#111827", fontWeight: 800 }}>{property.price}</p>
        <p style={{ margin: "4px 0 12px", color: "#6b7280" }}>{property.techSummary}</p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
          {property.highlights.map((item) => (
            <span key={item} className="badge" style={{ background: "#f3f4f6", color: "#374151" }}>
              {item}
            </span>
          ))}
        </div>

        <p style={{ margin: "0 0 8px", fontWeight: 700, color: "#312e81" }}>Lifestyle e sensação</p>
        <p style={{ margin: "0 0 14px", color: "#374151" }}>{property.lifestyle}</p>

        <p style={{ margin: "0 0 8px", fontWeight: 700 }}>Motivos do match</p>
        <ul style={{ margin: 0, paddingLeft: 18, color: "#4b5563", lineHeight: 1.5 }}>
          {property.reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      </div>

      <PropertyScore score={property.score} />
    </article>
  );
}
