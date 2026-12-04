import React from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Github } from "lucide-react";
import { Link } from "../components/Link";
import { Eyebrow } from "../components/Eyebrow";
import { projects } from "../data";
import type { Project } from "../types";

interface ProjectDetailProps {
  id: string;
}

export function ProjectDetail({ id }: ProjectDetailProps): React.ReactElement {
  const p: Project | undefined = projects.find((x) => x.id === id);
  if (!p) return <NotFound />;

  return (
    <main className="inner-page" id="main-content">
      <div className="container detail-breadcrumb">
        <Link href="/projects">Projects</Link>
        <span>/</span>
        <span>{p.name}</span>
      </div>
      <section className="detail-hero">
        <div className="container detail-hero-grid">
          <div>
            <Eyebrow>{`${p.category} · PROJECT ${p.number}`}</Eyebrow>
            <h1>
              {p.name.split(" ").slice(0, -1).join(" ")}
              <br />
              <em>{p.name.split(" ").slice(-1)}</em>
            </h1>
            <p>{p.description}</p>
            <div className="hero-actions">
              <Link href={`/docs/${p.id}`} className="button button-accent">
                Read documentation <BookOpen size={16} aria-hidden="true" />
              </Link>
              {p.repo ? (
                <Link
                  href={p.repo}
                  external
                  className="button button-outline"
                  aria-label={`GitHub repository for ${p.name}`}
                >
                  GitHub repository <Github size={16} aria-hidden="true" />
                </Link>
              ) : (
                <span className="button button-muted">
                  Repository link pending
                </span>
              )}
            </div>
          </div>
          <div className="detail-symbol">
            <span>{p.number}</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container detail-columns">
          <div>
            <Eyebrow>CAPABILITIES</Eyebrow>
            <h2>
              What it brings
              <br />
              <em>to the table.</em>
            </h2>
            <div className="feature-list">
              {p.features.map((f, i) => (
                <div key={f}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {f}
                </div>
              ))}
            </div>
          </div>
          <aside className="spec-panel">
            <Eyebrow>PROJECT PROFILE</Eyebrow>
            <div className="spec-row">
              <span>STATUS</span>
              <b>
                <i className="status-dot-inline" /> {p.status}
              </b>
            </div>
            <div className="spec-row">
              <span>DOCUMENTED VERSION</span>
              <b>{p.version}</b>
            </div>
            <div className="spec-row">
              <span>PRIMARY LANGUAGE</span>
              <b>{p.language}</b>
            </div>
            <div className="spec-row spec-stack">
              <span>TECHNOLOGY</span>
              <div className="tag-row">
                {p.stack.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
            <Link
              href={`/docs/${p.id}`}
              className="button button-outline button-full"
            >
              Open project docs <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}

function NotFound(): React.ReactElement {
  return (
    <div className="not-found" style={{ padding: "40px 20px" }}>
      <h1>Project not found</h1>
      <Link href="/projects" className="button button-accent">
        Back to projects <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}
