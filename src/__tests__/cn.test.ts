import { describe, it, expect } from "vitest";
import { cn } from "../lib/utils";

describe("cn() utility", () => {
  it("merges class names with clsx", () => {
    const result = cn("px-4", "py-2");
    expect(result).toContain("px-4");
    expect(result).toContain("py-2");
  });

  it("resolves Tailwind class conflicts via tailwind-merge", () => {
    const result = cn("px-4 py-2", "px-2");
    // tailwind-merge should remove px-4 and keep px-2 (last wins for conflicting utilities)
    expect(result).toContain("px-2");
    expect(result).toContain("py-2");
    expect(result).not.toContain("px-4");
  });

  it("handles conditional classes", () => {
    const isHidden = false;
    const result = cn("base", isHidden && "hidden", "visible");
    expect(result).toContain("base");
    expect(result).toContain("visible");
    expect(result).not.toContain("hidden");
  });

  it("handles undefined and null inputs", () => {
    const result = cn("base", undefined, null, "extra");
    expect(result).toContain("base");
    expect(result).toContain("extra");
  });

  it("handles empty input", () => {
    const result = cn();
    expect(result).toBe("");
  });

  it("returns string type", () => {
    const result = cn("test");
    expect(typeof result).toBe("string");
  });

  it("handles array of classes", () => {
    const result = cn(["flex", "items-center"], "gap-2");
    expect(result).toContain("flex");
    expect(result).toContain("items-center");
    expect(result).toContain("gap-2");
  });

  it("handles object syntax for conditional classes", () => {
    const result = cn("base", { active: true, disabled: false });
    expect(result).toContain("base");
    expect(result).toContain("active");
    expect(result).not.toContain("disabled");
  });
});
