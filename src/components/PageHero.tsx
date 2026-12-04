import React from "react";
import { Eyebrow } from "./Eyebrow";

interface PageHeroProps {
  number: string;
  kicker: string;
  title: React.ReactNode;
  lead: string;
}

export function PageHero({
  number,
  kicker,
  title,
  lead,
}: PageHeroProps): React.ReactElement {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <div className="page-number">
          {number} <span>/ NCRP</span>
        </div>
        <div>
          <Eyebrow>{kicker}</Eyebrow>
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
      </div>
    </section>
  );
}
