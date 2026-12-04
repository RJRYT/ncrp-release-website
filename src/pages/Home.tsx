import React from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link } from "../components/Link";
import { Heading } from "../components/Heading";
import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data";

export function Home(): React.ReactElement {
  return (
    <main className="inner-page" id="main-content">
      <Hero />
      <section className="intro-band">
        <div className="container intro-grid">
          <div className="intro-label">
            <span>01 — THE STORY</span>
            <div className="mini-rule" />
          </div>
          <div>
            <h2>
              Not just a server.
              <br />
              <em>A whole world of work.</em>
            </h2>
          </div>
          <div className="intro-copy">
            <p>
              NCRP brought together a custom SA-MP gamemode, a full-stack player
              portal and a dedicated Android launcher. The original server is
              offline, but the work behind it deserves a place to live.
            </p>
            <Link href="/about" className="under-link">
              Read the story <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section projects-section">
        <div className="container">
          <Heading
            kicker="02 — THE ECOSYSTEM"
            title="Three parts. One city."
            text="Explore the original NCRP software ecosystem, documented from the project READMEs."
            action={
              <Link href="/projects" className="under-link">
                All projects <ArrowRight size={15} />
              </Link>
            }
          />
          <div className="project-grid">
            {projects.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>
      <section className="quote-section">
        <div className="quote-overlay" />
        <div className="container quote-content">
          <Eyebrow light>BUILT IN NEW CITY</Eyebrow>
          <p>
            “The server may be offline.
            <br />
            <span>The knowledge doesn't have to be.</span>”
          </p>
          <div className="quote-caption">
            NCRP LEGACY &amp; OPEN SOURCE PROJECT
          </div>
        </div>
      </section>
      <section className="section release-section">
        <div className="container release-grid">
          <div>
            <Eyebrow>03 — THE NEXT CHAPTER</Eyebrow>
            <h2>
              Preserved with care.
              <br />
              <em>Released with purpose.</em>
            </h2>
          </div>
          <div>
            <p>
              The source projects are being prepared for public release.
              Documentation, dependencies, licensing and sensitive configuration
              are being reviewed before publication.
            </p>
            <div className="release-points">
              <span>
                <Check size={15} /> Original developer credits
              </span>
              <span>
                <Check size={15} /> Separate project repositories
              </span>
              <span>
                <Check size={15} /> Integrated documentation
              </span>
            </div>
            <Link href="/releases" className="button button-outline">
              Release information <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function Hero(): React.ReactElement {
  return (
    <section className="hero">
      <div className="hero-backdrop" />
      <div className="hero-grid" />
      <div className="hero-content">
        <Eyebrow light>NEW CITY ROLEPLAY · EST. 2020</Eyebrow>
        <h1>
          AN ERA ENDS.
          <br />
          <span>THE CODE</span>
          <br />
          LIVES ON<span className="hero-period">.</span>
        </h1>
        <p className="hero-lede">
          A city built by a community. An ecosystem built by developers. Now,
          its story and source are being preserved for everyone.
        </p>
        <div className="hero-actions">
          <Link href="/projects" className="button button-accent">
            Explore the projects <ArrowUpRight size={17} />
          </Link>
          <Link href="/about" className="text-link">
            Discover the legacy <ArrowRight size={16} />
          </Link>
        </div>
        <div className="hero-meta">
          <span>
            <i className="live-indicator" /> SERVER ARCHIVED
          </span>
          <span>THREE ORIGINAL PROJECTS</span>
          <span>ONE SHARED LEGACY</span>
        </div>
      </div>
      <div className="hero-side-note">
        <span>KERALA · SAN ANDREAS</span>
        <span className="vertical-line" />
      </div>
      <div className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={14} />
      </div>
      <div className="hero-stamp">
        <span>NEW CITY</span>
        <b>ROLEPLAY</b>
        <small>THE LEGACY PROJECT</small>
      </div>
    </section>
  );
}

function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}): React.ReactElement {
  return (
    <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <i aria-hidden="true" />
      {children}
    </div>
  );
}
