"use client";
import { useState } from "react";
import { Project } from "@/data/projects";
import { useLang } from "./LangProvider";

const badgeStyles: Record<string, { bg: string; color: string }> = {
  production: {
    bg: "rgba(0,229,160,0.08)",
    color: "var(--accent)",
  },
  dev: {
    bg: "var(--surface2)",
    color: "var(--text)",
  },
  team: {
    bg: "rgba(255,180,0,0.08)",
    color: "#ffc752",
  },
};

export default function ProjectCard({ project }: { project: Project }) {
  const { lang, tr } = useLang();
  const [expanded, setExpanded] = useState(false);
  const l = lang as "en" | "es";

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "28px",
        transition: "all 0.3s ease",
        cursor: "default",
        boxShadow: project.featured ? "0 4px 20px rgba(0,229,160,0.05)" : "none",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "translateY(-2px)";
        el.style.background = "var(--surface2)";
        el.style.boxShadow = project.featured ? "0 8px 30px rgba(0,229,160,0.08)" : "0 8px 30px rgba(0,0,0,0.2)";
        el.style.borderColor = project.featured ? "rgba(0,229,160,0.2)" : "var(--border2)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "translateY(0)";
        el.style.background = "var(--surface)";
        el.style.boxShadow = project.featured ? "0 4px 20px rgba(0,229,160,0.05)" : "none";
        el.style.borderColor = "var(--border)";
      }}
    >
      {/* Top row: domain badges + featured flag */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "14px",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {/* Domain badge */}
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 500,
              fontSize: "12px",
              padding: "4px 10px",
              borderRadius: "100px",
              background: "rgba(0,149,255,0.1)",
              color: "#5cb3ff",
            }}
          >
            {project.domain[l]}
          </span>
          {/* Status badge */}
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 500,
              fontSize: "12px",
              padding: "4px 10px",
              borderRadius: "100px",
              background: badgeStyles[project.badge].bg,
              color: badgeStyles[project.badge].color,
            }}
          >
            {project.status[l]}
          </span>
          {/* Role badge for team projects */}
          {project.badge === "team" && (
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 500,
                fontSize: "12px",
                padding: "4px 10px",
                borderRadius: "100px",
                background: "rgba(255,180,0,0.08)",
                color: "#ffc752",
              }}
            >
              {project.role[l]}
            </span>
          )}
        </div>
        {project.featured && (
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              fontSize: "12px",
              color: "var(--accent)",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            {tr.projects.featured}
          </span>
        )}
      </div>

      {/* Project name */}
      <h3
        style={{
          fontSize: "19px",
          fontWeight: 700,
          marginBottom: "8px",
          letterSpacing: "-0.01em",
        }}
      >
        {project.name}
      </h3>

      {/* Result summary */}
      <p
        style={{
          fontSize: "13px",
          color: "var(--muted)",
          lineHeight: 1.7,
          marginBottom: "16px",
        }}
      >
        {project.result[l]}
      </p>

      {/* NDA notice */}
      {project.confidential && (
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "rgba(0,229,160,0.6)",
            marginBottom: "14px",
          }}
        >
          🔒 {tr.projects.confidential}
        </p>
      )}

      {/* Stack tags */}
      <div
        style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}
      >
        {project.stack.map((s) => (
          <span
            key={s}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "var(--muted)",
              background: "var(--surface2)",
              padding: "4px 10px",
              borderRadius: "100px",
            }}
          >
            {s}
          </span>
        ))}
      </div>

      {/* Role (solo only) */}
      {project.badge !== "team" && (
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "var(--muted)",
            marginBottom: "14px",
          }}
        >
          {project.role[l]}
        </div>
      )}

      {/* Expand STAR button */}
      <button
        onClick={() => setExpanded(!expanded)}
        style={{
          fontFamily: "var(--font-sans)",
          fontWeight: 600,
          fontSize: "13px",
          color: expanded ? "var(--accent)" : "var(--text)",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "0",
          transition: "color 0.2s",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s",
          }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
        {expanded ? "Hide details" : "STAR breakdown"}
      </button>

      {/* STAR detail */}
      {expanded && (
        <div
          style={{
            marginTop: "16px",
            borderTop: "1px solid var(--border)",
            paddingTop: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          {(
            [
              ["star_situation", project.situation[l]],
              ["star_task", project.task[l]],
              ["star_action", project.action[l]],
              ["star_result", project.result[l]],
            ] as const
          ).map(([key, val]) => (
            <div key={key}>
              <div
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 600,
                  fontSize: "12px",
                  color: "var(--accent)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "6px",
                }}
              >
                {tr.projects[key]}
              </div>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--muted)",
                  lineHeight: 1.7,
                }}
              >
                {val}
              </p>
            </div>
          ))}
          {/* Links */}
          {(project.demo || project.github) && (
            <div style={{ display: "flex", gap: "12px", marginTop: "4px" }}>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    color: "var(--accent)",
                    textDecoration: "none",
                  }}
                >
                  ↗ Live demo
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    color: "var(--muted)",
                    textDecoration: "none",
                  }}
                >
                  ↗ GitHub
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
