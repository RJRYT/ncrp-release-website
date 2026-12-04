import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "../components/Link";
import { Eyebrow } from "../components/Eyebrow";
import { projects } from "../data";
import type { Project } from "../types";

interface DocDetailProps {
  id: string;
}

export function DocDetail({ id }: DocDetailProps): React.ReactElement {
  const p: Project | undefined = projects.find((x) => x.id === id);
  if (!p) return <NotFound />;

  return (
    <main className="inner-page" id="main-content">
      <div className="container detail-breadcrumb">
        <Link href="/docs">Documentation</Link>
        <span>/</span>
        <span>{p.name}</span>
      </div>
      <section className="doc-detail-head">
        <div className="container">
          <Eyebrow>{`${p.category} · REFERENCE GUIDE`}</Eyebrow>
          <h1>{p.name}</h1>
          <p>{p.description}</p>
          <div className="tag-row">
            {p.stack.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container doc-layout">
          <aside className="doc-toc">
            <span>ON THIS PAGE</span>
            {p.docs.map(([title], i) => (
              <a key={title} href={`#section-${i}`}>
                {String(i + 1).padStart(2, "0")} {title}
              </a>
            ))}
            <Link href="/docs" className="back-docs">
              <ArrowRight size={14} aria-hidden="true" /> All documentation
            </Link>
          </aside>
          <article className="doc-article">
            {p.docs.map(([title, body], i) => (
              <section id={`section-${i}`} key={title}>
                <div className="doc-section-number">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h2>{title}</h2>
                <p>{body}</p>
              </section>
            ))}
            <div className="doc-source-note">
              SOURCE BASIS: USER-SUPPLIED PROJECT README · CONTENT SUMMARIZED
              FOR THE NCRP LEGACY WEBSITE.
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

function NotFound(): React.ReactElement {
  return (
    <div className="not-found" style={{ padding: "40px 20px" }}>
      <h1>Documentation not found</h1>
      <Link href="/docs" className="button button-accent">
        Back to documentation <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}
