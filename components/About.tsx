"use client";
import { useLang } from "./LangProvider";

const certs = [
  "Cisco CCNA",
  "IBM Cybersecurity Analyst",
  "Software Development — Advanced Student",
  "UTN — Administrador de Redes Linux (Orientación en Ciberseguridad)",
];

export default function About() {
  const { tr } = useLang();

  return (
    <section
      id="about"
      style={{ padding: "80px 2rem", maxWidth: "900px", margin: "0 auto" }}
    >
      {/* Section label */}
      <div
        style={{
          fontFamily: "var(--font-sans)",
          fontWeight: 500,
          fontSize: "14px",
          color: "var(--accent)",
          marginBottom: "16px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        {tr.about.section}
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
          lineHeight: 1.1,
          marginBottom: "40px",
        }}
      >
        {tr.about.h2_line1}
        <br />
        <em style={{ fontStyle: "normal", color: "var(--accent)" }}>
          {tr.about.h2_line2}
        </em>
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
        }}
      >
        {/* Bio — full width */}
        <div
          style={{
            gridColumn: "span 2",
            background: "var(--surface)",
            border: "1px solid rgba(255,255,255,0.03)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            borderRadius: "24px",
            padding: "40px",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 500,
              fontSize: "15px",
              color: "var(--muted)",
              marginBottom: "16px",
            }}
          >
            {tr.about.bio_title}
          </div>
          <p style={{ fontSize: "15px", lineHeight: 1.75, color: "var(--text)" }}>
            {tr.about.bio}
          </p>
        </div>

        {/* Certifications */}
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid rgba(255,255,255,0.03)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            borderRadius: "24px",
            padding: "40px",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 500,
              fontSize: "15px",
              color: "var(--muted)",
              marginBottom: "16px",
            }}
          >
            {tr.about.certs_title}
          </div>
          <ul style={{ listStyle: "none" }}>
            {certs.map((c) => (
              <li
                key={c}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "14px",
                  color: "var(--text)",
                  padding: "14px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.03)",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    color: "var(--accent)",
                    fontSize: "14px",
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  •
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Focus areas */}
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid rgba(255,255,255,0.03)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            borderRadius: "24px",
            padding: "40px",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 500,
              fontSize: "15px",
              color: "var(--muted)",
              marginBottom: "16px",
            }}
          >
            {tr.about.focus_title}
          </div>
          <ul style={{ listStyle: "none" }}>
            {tr.about.focus.map((f) => (
              <li
                key={f}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "14px",
                  color: "var(--text)",
                  padding: "14px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.03)",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    color: "var(--accent)",
                    fontSize: "14px",
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  •
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
