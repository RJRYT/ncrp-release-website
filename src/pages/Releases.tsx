import React from "react";
import { ShieldAlert } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { Eyebrow } from "../components/Eyebrow";

export function Releases(): React.ReactElement {
  return (
    <main className="inner-page" id="main-content">
      <PageHero
        number="04"
        kicker="PUBLIC RELEASE"
        title={
          <>
            A careful release.
            <br />
            <em>Not a rushed upload.</em>
          </>
        }
        lead="The NCRP projects are being prepared for public availability. Repository publication and downloadable release artifacts should happen only after the source, license and dependency audits are complete."
      />
      <section className="section">
        <div className="container release-status-grid">
          <div className="release-status-card">
            <span className="status-large">01</span>
            <Eyebrow>GAMEMODE</Eyebrow>
            <h3>Pawn source</h3>
            <p>
              V6.x and V7 documentation snapshots identified. Public repository
              and release artifact pending.
            </p>
            <span className="pill-status">PREPARATION</span>
          </div>
          <div className="release-status-card">
            <span className="status-large">02</span>
            <Eyebrow>WEB PLATFORM</Eyebrow>
            <h3>UCP + Admin</h3>
            <p>
              Full-stack README supplied. Repository identified; source and Git
              history audit pending.
            </p>
            <span className="pill-status">PREPARATION</span>
          </div>
          <div className="release-status-card">
            <span className="status-large">03</span>
            <Eyebrow>ANDROID</Eyebrow>
            <h3>Dedicated launcher</h3>
            <p>
              Launcher README supplied. Signing keystore and native
              redistribution review required.
            </p>
            <span className="pill-status pill-warning">AUDIT REQUIRED</span>
          </div>
        </div>
      </section>
      <section className="section release-warning">
        <div className="container warning-box">
          <ShieldAlert size={24} aria-hidden="true" />
          <div>
            <h3>Release readiness comes first.</h3>
            <p>
              Do not treat a public GitHub repository as ready merely because
              its README is complete. Remove secrets from current files and Git
              history, verify third-party redistribution rights, and resolve the
              intended license and branding terms before publishing.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
