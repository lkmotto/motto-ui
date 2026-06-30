import { describe, it, expect } from "vitest";

describe("motto-ui", () => {
  it(
    "should load and have expected exports",
    async () => {
      const mottoUi = await import("../src");
      expect(mottoUi).toBeDefined();
    },
    30000,
  );
});
