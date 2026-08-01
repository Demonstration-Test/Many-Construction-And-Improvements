import "@fontsource/italiana/latin-400.css";
import "@fontsource/barlow-condensed/latin-500.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "./styles.css";

import { renderToString } from "react-dom/server";

import { App } from "./App";

export const routeMetadata: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Many Construction And Improvements | Hillside, New Jersey",
    description: "Roofing-first construction and exterior improvements for Hillside and nearby North Jersey communities.",
  },
  "/roofing/": {
    title: "Roofing | Many Construction And Improvements",
    description: "Roof repair, roof replacement, shingle and metal roofing, gutters, and soffit in Hillside and nearby North Jersey communities.",
  },
  "/improvements/": {
    title: "Construction Improvements | Many Construction And Improvements",
    description: "Siding, decks, patios, fencing, concrete, and interior renovation from Many Construction And Improvements.",
  },
  "/work/": {
    title: "Our Work | Many Construction And Improvements",
    description: "Company-published project photography from Many Construction And Improvements.",
  },
  "/reviews/": {
    title: "Reviews | Many Construction And Improvements",
    description: "Selected Google review feedback for Many Construction And Improvements.",
  },
  "/contact/": {
    title: "Call Many Construction And Improvements",
    description: "Call Many Construction And Improvements for roofing and construction work in Hillside and nearby North Jersey communities.",
  },
  "/404/": {
    title: "Page Not Found | Many Construction And Improvements",
    description: "The requested page was not found.",
  },
};

export function render(path: string) {
  return renderToString(<App path={path} />);
}
