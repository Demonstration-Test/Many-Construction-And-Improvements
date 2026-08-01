import "@fontsource/italiana/latin-400.css";
import "@fontsource/barlow-condensed/latin-500.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "./styles.css";

import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

import { App } from "./App";

const root = document.getElementById("root");

if (!root) throw new Error("Missing application root");

const application = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
);

if (root.querySelector("[data-app-shell]")) {
  hydrateRoot(root, application);
} else {
  createRoot(root).render(application);
}
