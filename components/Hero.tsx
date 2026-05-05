"use client";
import { useLang } from "./LangProvider";

const coreStack = [
  { label: "Node.js", highlight: true },
  { label: "Spring Boot", highlight: true },
  { label: "React", highlight: true },
  { label: "Angular", highlight: true },
  { label: "NestJS", highlight: false },
  { label: "PostgreSQL", highlight: false },
  { label: "Redis", highlight: false },
  { label: "RabbitMQ", highlight: false },
  { label: "TypeScript", highlight: false },
  { label: "Linux", highlight: false },
  { label: "Cisco CCNA", highlight: false },
  { label: "Docker", highlight: false },
];

export default function Hero() {
  const { tr } = useLang();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      style={{
        padding: "100px 2rem 80px",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      {/* Badge */}
      <div
        className="animate-fadeInUp delay-100"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          fontFamily: "var(--font-sans)",
          fontWeight: 600,
          fontSize: "12px",
          color: "var(--accent)",
          background: "rgba(0, 229, 160, 0.08)",
          padding: "6px 16px",
          borderRadius: "100px",
          marginBottom: "28px",
          letterSpacing: "0.02em",
        }}
      >
        <span
          style={{
            width: "6px",
            height: "6px",
            background: "var(--accent)",
            borderRadius: "50%",
            display: "inline-block",
            boxShadow: "0 0 8px rgba(0, 229, 160, 0.5)",
          }}
        />
        {tr.hero.badge}
      </div>

      {/* Heading */}
      <h1
        className="animate-fadeInUp delay-200"
        style={{
          fontSize: "clamp(48px, 8vw, 82px)",
          fontWeight: 800,
          lineHeight: 1.0,
          letterSpacing: "-0.03em",
          marginBottom: "24px",
        }}
      >
        {tr.hero.h1_line1}
        <br />
        <em style={{ fontStyle: "normal", color: "var(--accent)" }}>
          {tr.hero.h1_line2}
        </em>
        <br />
        {tr.hero.h1_line3}
      </h1>

      {/* Sub */}
      <p
        className="animate-fadeInUp delay-300"
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "16px",
          color: "var(--muted)",
          lineHeight: 1.7,
          maxWidth: "560px",
          marginBottom: "36px",
        }}
      >
        {tr.hero.sub}
      </p>

      {/* CTAs */}
      <div
        className="animate-fadeInUp delay-400"
        style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
      >
        <button
          onClick={() => scrollTo("projects")}
          style={{
            background: "var(--text)",
            color: "var(--bg)",
            fontFamily: "var(--font-sans)",
            fontSize: "14px",
            fontWeight: 600,
            padding: "12px 28px",
            borderRadius: "100px",
            cursor: "pointer",
            border: "none",
            transition: "transform 0.2s, background-color 0.2s",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.transform = "translateY(-2px)";
            el.style.background = "white";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.transform = "translateY(0)";
            el.style.background = "var(--text)";
          }}
        >
          {tr.hero.cta_primary}
        </button>
        <button
          onClick={() => scrollTo("contact")}
          style={{
            background: "var(--surface2)",
            color: "var(--text)",
            fontFamily: "var(--font-sans)",
            fontSize: "14px",
            fontWeight: 500,
            padding: "12px 28px",
            borderRadius: "100px",
            cursor: "pointer",
            border: "1px solid transparent",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = "var(--surface)";
            el.style.borderColor = "var(--border2)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = "var(--surface2)";
            el.style.borderColor = "transparent";
          }}
        >
          {tr.hero.cta_secondary}
        </button>
      </div>

      {/* Stack pills */}
      <div
        className="animate-fadeInUp delay-500"
        style={{ marginTop: "60px" }}
      >
        <div
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 600,
            fontSize: "12px",
            color: "var(--muted)",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            marginBottom: "14px",
          }}
        >
          {tr.hero.stack_label}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {coreStack.map((s) => (
            <span
              key={s.label}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                color: s.highlight ? "var(--text)" : "var(--muted)",
                background: s.highlight
                  ? "var(--surface2)"
                  : "transparent",
                border: "1px solid var(--border)",
                padding: "6px 14px",
                borderRadius: "100px",
              }}
            >
              {s.label}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "flex",
          gap: "40px",
          marginTop: "60px",
          borderTop: "1px solid var(--border)",
          paddingTop: "32px",
          flexWrap: "wrap",
        }}
      >
        {[
          { value: "5+", label: "Projects delivered" },
          { value: "3", label: "Regulated sectors" },
          { value: "2", label: "Systems in production" },
          { value: "CCNA", label: "Cisco certified" },
        ].map((stat) => (
          <div key={stat.label}>
            <div
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "32px",
                fontWeight: 700,
                color: "var(--text)",
                letterSpacing: "-0.02em",
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "13px",
                color: "var(--muted)",
                marginTop: "4px",
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
