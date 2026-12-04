import React from "react";
import { hydrateRoot } from "react-dom/client";
import { App } from "./ssr-app.jsx";
const root = document.getElementById("root");
hydrateRoot(root, <App initialPath={window.location.pathname} />);
