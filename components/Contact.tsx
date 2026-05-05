"use client";
import { useLang } from "./LangProvider";

// ─── EDIT YOUR CONTACT INFO HERE ───────────────────────────────────────────
const CONTACT = {
  email: "francomanomatias@gmail.com",
  linkedin: "https://linkedin.com/in/Matias-francomano",
  github: "https://github.com/Matifrancomano1",
};
// ───────────────────────────────────────────────────────────────────────────

export default function Contact() {
  const { tr } = useLang();

  const links = [
    {
      icon: "✉",
      label: "Email",
      text: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
      show: !!CONTACT.email,
    },
    {
      icon: "in",
      label: "LinkedIn",
      text: CONTACT.linkedin.replace("https://", ""),
      href: CONTACT.linkedin,
      show: !!CONTACT.linkedin,
    },
    {
      icon: "</>",
      label: "GitHub",
      text: CONTACT.github.replace("https://", ""),
      href: CONTACT.github,
      show: !!CONTACT.github,
    },
  
  ].filter((l) => l.show);

  return (
    <section
      id="contact"
      style={{ padding: "80px 2rem", maxWidth: "900px", margin: "0 auto" }}
    >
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
        {tr.contact.section}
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
        {tr.contact.h2_line1}
        <br />
        <em style={{ fontStyle: "normal", color: "var(--accent)" }}>
          {tr.contact.h2_line2}
        </em>
      </h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          maxWidth: "480px",
        }}
      >
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              background: "var(--surface)",
              border: "1px solid rgba(255,255,255,0.03)",
              boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
              borderRadius: "20px",
              padding: "20px 24px",
              fontFamily: "var(--font-sans)",
              fontSize: "14px",
              fontWeight: 500,
              color: "var(--text)",
              textDecoration: "none",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "var(--surface2)";
              el.style.transform = "translateY(-4px)";
              el.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "var(--surface)";
              el.style.transform = "translateY(0)";
              el.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)";
            }}
          >
            <span
              style={{
                width: "24px",
                textAlign: "center",
                fontSize: "16px",
                flexShrink: 0,
                color: "var(--muted)",
              }}
            >
              {link.icon}
            </span>
            <span style={{ flex: 1 }}>{link.text}</span>
            <span
              style={{
                color: "var(--muted)",
                fontSize: "12px",
              }}
            >
              {link.label}
            </span>
          </a>
        ))}
      </div>

      {/* Available badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          fontFamily: "var(--font-sans)",
          fontWeight: 600,
          fontSize: "13px",
          background: "rgba(0, 229, 160, 0.08)",
          color: "var(--accent)",
          padding: "8px 20px",
          borderRadius: "100px",
          marginTop: "28px",
        }}
      >
        <span
          style={{
            width: "6px",
            height: "6px",
            background: "var(--accent)",
            borderRadius: "50%",
            display: "inline-block",
            flexShrink: 0,
            boxShadow: "0 0 8px rgba(0, 229, 160, 0.5)",
          }}
        />
        {tr.contact.available}
      </div>
    </section>
  );
}
