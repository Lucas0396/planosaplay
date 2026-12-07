import { describe, it, expect } from "vitest";
import { pickNextName } from "@/components/PurchaseNotifications";

describe("pickNextName", () => {
  it("never returns an already shown name", () => {
    for (let i = 0; i < 50; i++) expect(pickNextName(["João", "Maria"], ["João"])).toBe("Maria");
  });
  it("returns null when every name was shown", () => {
    expect(pickNextName(["João"], ["João"])).toBeNull();
  });
});
