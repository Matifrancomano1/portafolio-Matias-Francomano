"use client";
import { useLang } from "./LangProvider";

const icons = ["✦", "✦", "✦"];

export default function Services() {
  const { tr } = useLang();

  return (
    <section
      id="services"
      style={{ padding: "80px 2rem", maxWidth: "900px", margin: "0 auto" }}
    >
      <div
        style={{
          fontFamily: "var(--font-sans)",
          fontWeight: 600,
          fontSize: "12px",
          color: "var(--accent)",
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          marginBottom: "16px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        {tr.services.section}
        <span
          style={{
            flex: 1,
            height: "1px",
            background: "var(--border2)",
            maxWidth: "60px",
            display: "inline-block",
          }}
        />
      </div>

      <h2
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "clamp(32px, 5vw, 48px)",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          marginBottom: "40px",
        }}
      >
        <em style={{ fontStyle: "normal", color: "var(--accent)" }}>
          {tr.services.h2}
        </em>
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "16px",
        }}
      >
        {tr.services.items.map((item, i) => (
          <div
            key={item.title}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              padding: "32px",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "var(--surface2)";
              el.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "var(--surface)";
              el.style.transform = "translateY(0)";
            }}
          >
            <span
              style={{
                fontSize: "20px",
                marginBottom: "20px",
                display: "block",
                color: "var(--accent)",
              }}
            >
              {icons[i]}
            </span>
            <h3
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "18px",
                fontWeight: 600,
                marginBottom: "12px",
                letterSpacing: "-0.01em",
              }}
            >
              {item.title}
            </h3>
            <p
              style={{
                fontSize: "13px",
                color: "var(--muted)",
                lineHeight: 1.7,
              }}
            >
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
