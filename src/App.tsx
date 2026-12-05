import React, { useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { usePath } from "./hooks/usePath";
import { navItems, site } from "./data";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Projects } from "./pages/Projects";
import { ProjectDetail } from "./pages/ProjectDetail";
import { Docs } from "./pages/Docs";
import { DocDetail } from "./pages/DocDetail";
import { Releases } from "./pages/Releases";
import { License } from "./pages/License";
import { Developers } from "./pages/Developers";
import { Codroid } from "./pages/Codroid";
import { NotFound } from "./pages/NotFound";

export interface AppProps {
  initialPath?: string;
}

export function App({ initialPath = "/" }: AppProps): React.ReactElement {
  const path = usePath(initialPath);
  const parts = path.split("/").filter(Boolean);

  let page: React.ReactElement;
  if (path === "/") {
    page = <Home />;
  } else if (path === "/about") {
    page = <About />;
  } else if (path === "/projects") {
    page = <Projects />;
  } else if (parts[0] === "projects" && parts[1]) {
    page = <ProjectDetail id={parts[1]} />;
  } else if (path === "/docs") {
    page = <Docs />;
  } else if (parts[0] === "docs" && parts[1]) {
    page = <DocDetail id={parts[1]} />;
  } else if (path === "/releases") {
    page = <Releases />;
  } else if (path === "/license") {
    page = <License />;
  } else if (path === "/developers") {
    page = <Developers />;
  } else if (path === "/codroid") {
    page = <Codroid />;
  } else {
    page = <NotFound />;
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  return (
    <div>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header path={path} navItems={navItems} site={site} />
      {page}
      <Footer />
      <div className="site-grain" aria-hidden="true" />
    </div>
  );
}
