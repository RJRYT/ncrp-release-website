import React from "react";
import { PageHero } from "../components/PageHero";
import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data";

export function Projects(): React.ReactElement {
  return (
    <main className="inner-page" id="main-content">
      <PageHero
        number="02"
        kicker="THE ECOSYSTEM"
        title={
          <>
            Built as one.
            <br />
            <em>Released as three.</em>
          </>
        }
        lead="Three independent projects made up the NCRP experience. Each has its own technology, architecture and release considerations."
      />
      <section className="section">
        <div className="container">
          <div className="project-grid project-grid-large">
            {projects.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
