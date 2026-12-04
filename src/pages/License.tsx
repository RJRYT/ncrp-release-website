import React from "react";
import { ShieldAlert } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { Eyebrow } from "../components/Eyebrow";

export function License(): React.ReactElement {
  return (
    <main className="inner-page" id="main-content">
      <PageHero
        number="05"
        kicker="USAGE & ATTRIBUTION"
        title={
          <>
            Credit the work.
            <br />
            <em>Respect the rights.</em>
          </>
        }
        lead="The intended community policy is free use and modification with original NCRP/RJRYT attribution preserved. The exact legal terms must be finalized before source publication."
      />
      <section className="section">
        <div className="container license-content">
          <div>
            <Eyebrow>INTENDED RELEASE POLICY</Eyebrow>
            <h2>
              Free to build on.
              <br />
              <em>Never erase the origin.</em>
            </h2>
          </div>
          <div className="prose">
            <p>
              The project owner's stated intention is to let developers use and
              modify the released projects without charge while retaining
              original credits and NCRP branding. This page describes that
              intention; it is not itself a software license or legal grant of
              rights.
            </p>
            <p>
              The supplied READMEs currently show different license positions:
              the gamemode documentation says all rights reserved and prohibits
              redistribution or modification without permission; the UCP README
              identifies ISC; and the Android launcher README identifies MIT.
              These statements conflict with the planned public-release policy
              and must be reconciled by the respective rights holders.
            </p>
            <p>
              Mandatory preservation of logos, in-app branding or project
              identity may not be compatible with standard open-source licenses
              as defined by the OSI. The final terms may therefore be a
              source-available license with explicit permissions and conditions.
              Obtain legal review before publication.
            </p>
            <div className="license-callout">
              <ShieldAlert size={18} aria-hidden="true" />
              <span>
                Until an approved license file is published in each repository,
                treat the source as not yet licensed for public reuse.
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
