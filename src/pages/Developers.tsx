import React from "react";
import { ArrowUpRight, ShieldAlert, Terminal } from "lucide-react";
import { Link } from "../components/Link";
import { PageHero } from "../components/PageHero";
import { Eyebrow } from "../components/Eyebrow";

interface DevelopersProps {}

export function Developers(): React.ReactElement {
  const team = [
    {
      name: "CODROID DEVELOPERS",
      role: "Lead Development Team",
      link: "https://discord.gg/XcsZXk6uFF",
      icon: ShieldAlert,
    },
    {
      name: "RJRYT",
      role: "Owner & Developer",
      link: "https://rjryt.com/",
      icon: Terminal,
    },
    {
      name: "BO$$",
      role: "Owner & Developer",
      link: "https://cruz-gaming.github.io/",
      icon: Terminal,
    },
    {
      name: "LOKO",
      role: "Owner & Developer",
      link: "https://aswinvlunreal.github.io/",
      icon: Terminal,
    },
  ];

  return (
    <main className="inner-page" id="main-content">
      <PageHero
        number="06"
        kicker="DEVELOPMENT TEAM"
        title={
          <>
            Hands behind the
            <br />
            <em>project.</em>
          </>
        }
        lead="Meet the developers and owners behind the NCRP Legacy Project and the CODROID DEVELOPERS team."
      />
      <section className="section">
        <div className="container">
          <Eyebrow>DEVELOPMENT TEAM</Eyebrow>
          <h2>
            The people
            <br />
            <em>who built it.</em>
          </h2>
          <p>
            NCRP was built and maintained by CODROID DEVELOPERS, a team of
            dedicated developers and owners who brought the San Andreas
            Multiplayer roleplay ecosystem to life.
          </p>
          <div className="developer-grid">
            {team.map((member) => (
              <div key={member.name} className="developer-card">
                <div className="developer-icon">
                  <member.icon size={32} aria-hidden="true" />
                </div>
                <div className="developer-info">
                  <h3>{member.name}</h3>
                  <span className="developer-role">{member.role}</span>
                </div>
                <Link
                  href={member.link}
                  external
                  className="developer-link"
                  aria-label={`Visit ${member.name}`}
                >
                  Visit profile <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
          <div className="discord-callout">
            <ShieldAlert size={20} aria-hidden="true" />
            <div>
              <b>Join the community.</b>
              <p>
                Connect with the CODROID DEVELOPERS team on Discord for support,
                updates, and discussion.
              </p>
            </div>
            <Link
              href="https://discord.gg/XcsZXk6uFF"
              external
              className="button button-accent"
            >
              Join Discord <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
