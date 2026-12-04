import React, { useState } from "react";
import { ArrowUpRight, Search, ShieldAlert } from "lucide-react";
import { Link } from "../components/Link";
import { PageHero } from "../components/PageHero";
import { projects } from "../data";

export function Docs(): React.ReactElement {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("all");

  const filtered = projects.filter(
    (p) =>
      (selected === "all" || selected === p.id) &&
      `${p.name} ${p.description} ${p.features.join(" ")} ${p.docs
        .map((d) => d.join(" "))
        .join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );

  return (
    <main className="inner-page" id="main-content">
      <PageHero
        number="03"
        kicker="DOCUMENTATION"
        title={
          <>
            The details
            <br />
            <em>behind the build.</em>
          </>
        }
        lead="Project documentation compiled from the README files supplied for the original NCRP repositories. Content is presented as a reference, not a guarantee of current compatibility."
      />
      <section className="section docs-section">
        <div className="container">
          <div className="docs-toolbar">
            <div className="search-field">
              <Search size={17} aria-hidden="true" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search project documentation…"
                aria-label="Search documentation"
              />
            </div>
            <div
              className="filter-tabs"
              role="tablist"
              aria-label="Filter documentation by project"
            >
              {[
                ["all", "All"],
                ["gamemode", "Gamemode"],
                ["ucp", "UCP"],
                ["launcher", "Android"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={selected === id}
                  className={selected === id ? "selected" : ""}
                  onClick={() => setSelected(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="docs-list">
            {filtered.map((p) => (
              <Link href={`/docs/${p.id}`} className="docs-project" key={p.id}>
                <div className="docs-project-index">{p.number}</div>
                <div>
                  <span>{p.category}</span>
                  <h3>{p.name}</h3>
                  <p>{p.short}</p>
                </div>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
            {filtered.length === 0 && (
              <div className="empty-state">
                No documentation matched that search. Try another term.
              </div>
            )}
          </div>
          <div className="docs-note">
            <ShieldAlert size={18} aria-hidden="true" />
            <p>
              <b>Before using these instructions:</b> review the release audit
              notes. The source READMEs contain examples of sensitive
              configuration and describe licenses that need reconciliation with
              the planned attribution and branding policy. This public
              documentation intentionally excludes secret values and signing
              credentials.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
