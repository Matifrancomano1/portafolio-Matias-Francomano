"use client";
import { useState } from "react";
import { projects, ProjectCategory } from "@/data/projects";
import { useLang } from "./LangProvider";
import ProjectCard from "./ProjectCard";

type Filter = "all" | ProjectCategory;

export default function Projects() {
  const { tr } = useLang();
  const [active, setActive] = useState<Filter>("all");

  const filtered =
    active === "all"
      ? projects
      : projects.filter((p) => p.categories.includes(active));

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: tr.projects.filters.all },
    { key: "fullstack", label: tr.projects.filters.fullstack },
    { key: "gov", label: tr.projects.filters.gov },
    { key: "saas", label: tr.projects.filters.saas },
    { key: "health", label: tr.projects.filters.health },
  ];

  return (
    <section
      id="projects"
      style={{ padding: "80px 2rem", maxWidth: "900px", margin: "0 auto" }}
    >
      {/* Section label */}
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
        {tr.projects.section}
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
          marginBottom: "36px",
        }}
      >
        {tr.projects.h2_line1}
        <br />
        <em style={{ fontStyle: "normal", color: "var(--accent)" }}>
          {tr.projects.h2_line2}
        </em>
      </h2>

      {/* Filter buttons */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          marginBottom: "28px",
          flexWrap: "wrap",
        }}
      >
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setActive(f.key)}
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 500,
              fontSize: "13px",
              background:
                active === f.key ? "var(--surface2)" : "transparent",
              border: "1px solid var(--border)",
              color: active === f.key ? "var(--text)" : "var(--muted)",
              padding: "6px 16px",
              borderRadius: "100px",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gap: "16px" }}>
        {filtered.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
