import { describe, it, expect } from "vitest";
import { cn } from "../lib/utils";

describe("cn() utility", () => {
  it("merges class names correctly", () => {
    const result = cn("text-sm", "font-bold", "text-primary");
    expect(result).toContain("text-sm");
    expect(result).toContain("font-bold");
    expect(result).toContain("text-primary");
  });

  it("handles conditional classes (falsy values are filtered out)", () => {
    const isActive = false;
    const isDisabled = true;

    const result = cn(
      "base-btn",
      isActive && "active",
      isDisabled && "disabled",
      "rounded"
    );

    expect(result).toContain("base-btn");
    expect(result).not.toContain("active");
    expect(result).toContain("disabled");
    expect(result).toContain("rounded");
  });

  it("handles undefined and null values", () => {
    const result = cn("header", undefined, null, "footer");
    expect(result).toContain("header");
    expect(result).toContain("footer");
    expect(result).not.toContain("undefined");
    expect(result).not.toContain("null");
  });

  it("resolves tailwind-merge conflicts when utility classes clash", () => {
    // Later class overrides earlier conflicting utility
    const result = cn("p-4 m-2", "p-6");
    expect(result).toContain("p-6");
    expect(result).not.toContain("p-4");
    expect(result).toContain("m-2");
  });

  it("returns an empty string when called with no arguments", () => {
    const result = cn();
    expect(result).toBe("");
  });
});
