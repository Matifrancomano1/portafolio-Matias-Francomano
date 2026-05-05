"use client";
import { useLang } from "./LangProvider";

export default function Footer() {
  const { tr } = useLang();

  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "24px 2rem",
        maxWidth: "900px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "12px",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          color: "var(--muted)",
        }}
      >
        Matias Francomano © {new Date().getFullYear()} · {tr.footer.available}
      </p>
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          color: "var(--accent)",
        }}
      >
        matiasfranco.vercel.app
      </p>
    </footer>
  );
}
