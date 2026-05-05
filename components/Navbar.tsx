"use client";
import { useLang } from "./LangProvider";

export default function Navbar() {
  const { lang, toggleLang, tr } = useLang();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(8,11,16,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        padding: "0 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "56px",
      }}
    >
      {/* Logo */}
      <div
        style={{
          fontFamily: "var(--font-syne)",
          fontSize: "15px",
          fontWeight: 700,
          letterSpacing: "0.04em",
          cursor: "pointer",
        }}
        onClick={() => scrollTo("top")}
      >
        MF<span style={{ color: "var(--accent)" }}>.</span>
      </div>

      {/* Links */}
      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        {(["about", "projects", "services", "contact"] as const).map((id) => (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "13px",
              color: "var(--muted)",
              background: "none",
              border: "none",
              cursor: "pointer",
              transition: "color 0.2s",
              padding: 0,
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "var(--accent)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "var(--muted)")
            }
          >
            {tr.nav[id]}
          </button>
        ))}
      </div>

      {/* Lang toggle */}
      <button
        onClick={toggleLang}
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "12px",
          background: "var(--surface2)",
          border: "1px solid var(--border2)",
          color: "var(--text)",
          padding: "4px 12px",
          borderRadius: "4px",
          cursor: "pointer",
          display: "flex",
          gap: "6px",
          alignItems: "center",
        }}
      >
        <span
          style={{
            opacity: lang === "en" ? 1 : 0.4,
            color: lang === "en" ? "var(--accent)" : "var(--text)",
          }}
        >
          EN
        </span>
        <span style={{ opacity: 0.2 }}>/</span>
        <span
          style={{
            opacity: lang === "es" ? 1 : 0.4,
            color: lang === "es" ? "var(--accent)" : "var(--text)",
          }}
        >
          ES
        </span>
      </button>
    </nav>
  );
}
