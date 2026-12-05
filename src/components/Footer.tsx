import { ExternalLink } from "lucide-react";
import { Link } from "./Link";
import { projects, site } from "../data";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="brand footer-brand">
            <span className="brand-mark">N</span>
            <span className="brand-copy">
              <b>
                NCRP<span>.</span>
              </b>
              <small>LEGACY PROJECT</small>
            </span>
          </div>
          <p>
            Built for a community.
            <br /> Shared with the next generation.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <b>EXPLORE</b>
            <Link href="/about">The legacy</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/docs">Documentation</Link>
            <Link href="/developers">Developers</Link>
            <Link href="/codroid">CODROID</Link>
          </div>
          <div>
            <b>PROJECTS</b>
            {projects.map((p) => (
              <Link key={p.id} href={`/projects/${p.id}`}>
                {p.name}
              </Link>
            ))}
          </div>
          <div>
            <b>ELSEWHERE</b>
            <Link
              href={site.githubProfile}
              external
              aria-label="GitHub profile"
            >
              GitHub <ExternalLink size={12} aria-hidden="true" />
            </Link>
            <Link href="/license">Usage &amp; attribution</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span suppressHydrationWarning>
          © {new Date().getFullYear()} NCRP Legacy Project. Original credits
          belong to their respective contributors.
        </span>
        <span>AN ERA ENDS. THE CODE LIVES ON.</span>
      </div>
    </footer>
  );
}
