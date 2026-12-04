import { useState } from "react";
import { ArrowUpRight, Github, Menu, X } from "lucide-react";
import { Link } from "./Link";
import type { NavItem, Site } from "../types";

interface HeaderProps {
  path: string;
  navItems: NavItem[];
  site: Site;
}

export function Header({ path, navItems, site }: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark">N</span>
          <span className="brand-copy">
            <b>
              NCRP<span>.</span>
            </b>
            <small>LEGACY PROJECT</small>
          </span>
        </Link>
        <nav className={`main-nav ${open ? "is-open" : ""}`}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={path.startsWith(item.href) ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/about"
            className="nav-mobile-link"
            onClick={() => setOpen(false)}
          >
            About NCRP
          </Link>
        </nav>
        <div className="header-actions">
          <Link
            href={site.githubProfile}
            className="github-link"
            external
            aria-label="GitHub profile"
          >
            <Github size={16} aria-hidden="true" />
            <span>GitHub</span>
          </Link>
          <Link href="/projects" className="button button-small button-light">
            Explore projects <ArrowUpRight size={15} />
          </Link>
        </div>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
