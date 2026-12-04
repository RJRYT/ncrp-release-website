import React from "react";
import { ArrowUpRight, ShieldAlert } from "lucide-react";
import { Link } from "../components/Link";
import { Heading } from "../components/Heading";
import { PageHero } from "../components/PageHero";
import { Eyebrow } from "../components/Eyebrow";
import { history } from "../data";

export function About(): React.ReactElement {
  return (
    <main className="inner-page" id="main-content">
      <PageHero
        number="01"
        kicker="THE LEGACY"
        title={
          <>
            A city that
            <br />
            <em>left a mark.</em>
          </>
        }
        lead="New City Roleplay was a SA-MP roleplay community supported by a custom-built software ecosystem. This is the story of the work being preserved."
      />
      <section className="section">
        <div className="container about-split">
          <div>
            <Eyebrow>THE IDEA</Eyebrow>
            <h2>
              More than gameplay.
              <br />
              <em>Made from the ground up.</em>
            </h2>
          </div>
          <div className="prose">
            <p>
              New City Roleplay (NCRP) was built around the San Andreas
              Multiplayer modification for Grand Theft Auto: San Andreas. Its
              ecosystem extended beyond the server itself: a Pawn gamemode
              powered the roleplay world, a MERN-based User Control Panel
              connected players to their accounts and administration, and a
              dedicated Android launcher provided a mobile entry point.
            </p>
            <p>
              The original game server has been offline for a long time. The
              software remained private until the decision to prepare it for
              public release as a developer resource.
            </p>
            <p>
              This website documents the projects based on the README files
              supplied for the gamemode's V6 and V7 branches, the UCP and the
              Android launcher. It does not claim that every dependency is
              redistributable or that the projects are currently maintained.
            </p>
          </div>
        </div>
      </section>
      <section className="section timeline-section">
        <div className="container">
          <Heading
            kicker="A FEW CHAPTERS"
            title="The road so far."
            text="A high-level timeline based on the supplied project documentation and project history."
          />
          <div className="timeline">
            {history.map((item) => (
              <div className="timeline-item" key={item.year}>
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-marker">
                  <i />
                </div>
                <div className="timeline-copy">
                  <span>{item.type}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container attribution-strip">
        <ShieldAlert size={20} aria-hidden="true" />
        <div>
          <b>Respect the original work.</b>
          <p>
            Developer credits, third-party licenses and branding permissions
            must be reviewed and preserved as part of the public release.
          </p>
        </div>
        <Link href="/license" className="under-link">
          Attribution policy <ArrowUpRight size={14} />
        </Link>
      </section>
    </main>
  );
}
