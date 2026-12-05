import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "./style.css";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Unable to find #root element for hydration");
}

// Use hydrateRoot when server-rendered content exists (production),
// otherwise fall back to createRoot (development).
if (rootElement.children.length > 0) {
  hydrateRoot(rootElement, <App initialPath={window.location.pathname} />);
} else {
  createRoot(rootElement).render(
    <App initialPath={window.location.pathname} />,
  );
}
