import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "../components/Link";
import { PageHero } from "../components/PageHero";
import { Eyebrow } from "../components/Eyebrow";

interface CodroidProps {}

const DISCORD_URL = "https://discord.gg/XcsZXk6uFF";

export function Codroid(): React.ReactElement {
  return (
    <main className="inner-page" id="main-content">
      <PageHero
        number="07"
        kicker="CODROID DEVELOPERS"
        title={
          <>
            Join the
            <br />
            <em>community.</em>
          </>
        }
        lead="Join the CODROID DEVELOPERS Discord server."
      />
      <section className="section">
        <div className="container">
          <Eyebrow>CODROID DEVELOPERS</Eyebrow>
          <h2>Join our Discord</h2>
          <p>
            Connect with the CODROID DEVELOPERS team for support, updates, and
            community discussion.
          </p>
          <Link href={DISCORD_URL} external className="button button-accent">
            Open Discord <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
