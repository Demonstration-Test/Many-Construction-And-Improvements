// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { SiteHeader } from "./site-header";

describe("mobile navigation", () => {
  it("keeps the desktop header quiet without a duplicate call action", () => {
    render(<SiteHeader currentPath="/" />);

    expect(screen.queryByRole("link", { name: "Call now" })).not.toBeInTheDocument();
  });

  it("exposes one labelled menu control and closes after navigation", async () => {
    const user = userEvent.setup();
    render(<SiteHeader currentPath="/" />);

    const menu = screen.getByRole("button", { name: /open navigation/i });
    expect(menu).toHaveAttribute("aria-expanded", "false");

    await user.click(menu);
    expect(menu).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: /primary/i })).toHaveClass(
      "site-nav--open",
    );

    const roofingLink = screen.getByRole("link", { name: "Roofing" });
    roofingLink.addEventListener("click", (event) => event.preventDefault());
    await user.click(roofingLink);
    expect(menu).toHaveAttribute("aria-expanded", "false");
  });
});
