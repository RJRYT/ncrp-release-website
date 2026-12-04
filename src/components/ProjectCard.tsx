import React from "react";
import { ArrowUpRight, Layers3, Smartphone, Terminal } from "lucide-react";
import { Link } from "./Link";
import type { Project } from "../types";

const iconMap: Record<string, React.ElementType> = {
  terminal: Terminal,
  panels: Layers3,
  smartphone: Smartphone,
};

interface ProjectCardProps {
  p: Project;
}

export function ProjectCard({ p }: ProjectCardProps) {
  const Icon = iconMap[p.icon] ?? Terminal;

  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-index">{p.number} / 03</span>
        <span className="project-category">{p.category}</span>
      </div>
      <div className="project-icon">
        <Icon size={25} aria-hidden="true" />
      </div>
      <h3>{p.name}</h3>
      <p>{p.description}</p>
      <div className="tag-row">
        {p.stack.slice(0, 3).map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="project-card-bottom">
        <span className="status-dot">{p.status}</span>
        <Link
          href={`/projects/${p.id}`}
          className="round-arrow"
          aria-label={`Explore ${p.name}`}
        >
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
