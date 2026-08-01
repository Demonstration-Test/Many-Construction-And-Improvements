import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { App } from "./App";

const routeCases = [
  ["/", "PROTECTION, RESTORED."],
  ["/roofing/", "ROOFING, WITHOUT THE GUESSWORK."],
  ["/improvements/", "THE WORK AROUND THE ROOF MATTERS, TOO."],
  ["/work/", "WORK, DOCUMENTED."],
  ["/reviews/", "PROFESSIONAL, RELIABLE, HONEST."],
  ["/contact/", "START WITH A CALL."],
] as const;

describe("static routes", () => {
  it.each(routeCases)("renders %s with its route heading and phone action", (path, heading) => {
    const html = renderToStaticMarkup(<App path={path} />);
    const visibleText = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").toUpperCase();

    expect(visibleText).toContain(heading);
    expect(html).toContain('href="tel:+19733927680"');
    expect(html).toContain("Many Construction And Improvements");
  });

  it("renders a useful not-found page without inventing a conversion path", () => {
    const html = renderToStaticMarkup(<App path="/missing/" />);
    const visibleText = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").toUpperCase();

    expect(visibleText).toContain("PAGE NOT FOUND.");
    expect(html).toContain('href="/"');
    expect(html).toContain('href="tel:+19733927680"');
  });
});
