import { describe, expect, it } from "vitest";

import { business } from "./business";

describe("approved public business data", () => {
  it("keeps the exact public identity and one call-only conversion path", () => {
    expect(business.name).toBe("Many Construction And Improvements");
    expect(business.phone.display).toBe("(973) 392-7680");
    expect(business.phone.href).toBe("tel:+19733927680");
    expect(business.email).toBeUndefined();
  });

  it("publishes only the approved location, service area, rating, and hours", () => {
    expect(business.location).toBe("Hillside, New Jersey");
    expect(business.serviceArea).toBe(
      "Hillside and nearby North Jersey communities",
    );
    expect(business.reviews).toEqual({ rating: 5, count: 27 });
    expect(business.hours).toEqual([
      ["Monday", "6:30 AM–7 PM"],
      ["Tuesday", "6:30 AM–7 PM"],
      ["Wednesday", "6:30 AM–7 PM"],
      ["Thursday", "6:30 AM–7 PM"],
      ["Friday", "6:30 AM–7 PM"],
      ["Saturday", "6:30 AM–6 PM"],
      ["Sunday", "Closed"],
    ]);
  });
});
