import React, { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "../components/Link";
import { PageHero } from "../components/PageHero";
import { Eyebrow } from "../components/Eyebrow";

interface CodroidProps {}

const DISCORD_URL = "https://discord.gg/XcsZXk6uFF";

export function Codroid(): React.ReactElement {
  useEffect(() => {
    window.location.replace(DISCORD_URL);
  }, []);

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
        lead="Redirecting you to the CODROID DEVELOPERS Discord server…"
      />
      <section className="section">
        <div className="container">
          <Eyebrow>CODROID DEVELOPERS</Eyebrow>
          <h2>Redirecting to Discord</h2>
          <p>
            You are being redirected to the CODROID DEVELOPERS Discord server.
            If you are not redirected automatically, click the button below.
          </p>
          <Link href={DISCORD_URL} external className="button button-accent">
            Open Discord <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
