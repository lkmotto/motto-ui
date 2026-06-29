import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import React from "react";

// Import components
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { Skeleton } from "../components/ui/skeleton";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
} from "../components/ui/pagination";
import { cn } from "../lib/utils";

describe("Button component", () => {
  it("renders without errors", () => {
    const { container } = render(<Button>Click me</Button>);
    const button = container.querySelector("button");
    expect(button).not.toBeNull();
    expect(button?.textContent).toBe("Click me");
  });

  it("renders with default variant", () => {
    const { container } = render(<Button>Default</Button>);
    const button = container.querySelector("button");
    expect(button?.className).toContain("bg-primary");
  });

  it("renders with different variants", () => {
    const { container } = render(<Button variant="destructive">Delete</Button>);
    const button = container.querySelector("button");
    expect(button?.className).toContain("bg-destructive");
  });

  it("renders with different sizes", () => {
    const { container } = render(<Button size="sm">Small</Button>);
    const button = container.querySelector("button");
    expect(button?.className).toContain("min-h-8");
  });

  it("applies custom className", () => {
    const { container } = render(
      <Button className="custom-class">Custom</Button>,
    );
    const button = container.querySelector("button");
    expect(button?.className).toContain("custom-class");
  });

  it("has displayName", () => {
    expect(Button.displayName).toBe("Button");
  });
});

describe("Badge component", () => {
  it("renders without errors", () => {
    const { container } = render(<Badge>New</Badge>);
    const badge = container.querySelector("div");
    expect(badge).not.toBeNull();
    expect(badge?.textContent).toBe("New");
  });

  it("renders with variant", () => {
    const { container } = render(<Badge variant="secondary">Beta</Badge>);
    const badge = container.querySelector("div");
    expect(badge?.className).toContain("bg-secondary");
  });
});

describe("Card component", () => {
  it("renders with sub-components", () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>Test Title</CardTitle>
        </CardHeader>
        <CardContent>Content here</CardContent>
      </Card>,
    );
    expect(container.textContent).toContain("Test Title");
    expect(container.textContent).toContain("Content here");
  });

  it("has displayNames", () => {
    expect(Card.displayName).toBe("Card");
    expect(CardHeader.displayName).toBe("CardHeader");
    expect(CardContent.displayName).toBe("CardContent");
  });
});

describe("Input component", () => {
  it("renders input element", () => {
    const { container } = render(<Input placeholder="Type here" />);
    const input = container.querySelector("input");
    expect(input).not.toBeNull();
    expect(input?.getAttribute("placeholder")).toBe("Type here");
  });
});

describe("Label component", () => {
  it("renders label element", () => {
    const { container } = render(<Label>Email</Label>);
    expect(container.textContent).toBe("Email");
  });
});

describe("Separator component", () => {
  it("renders without errors", () => {
    const { container } = render(<Separator />);
    expect(container.firstChild).not.toBeNull();
  });
});

describe("Skeleton component", () => {
  it("renders without errors", () => {
    const { container } = render(<Skeleton className="h-4 w-4" />);
    expect(container.firstChild).not.toBeNull();
  });
});

describe("Pagination components", () => {
  it("renders pagination with links", () => {
    const { container } = render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">2</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    );
    const links = container.querySelectorAll("a");
    expect(links.length).toBeGreaterThanOrEqual(2);
  });

  it("PaginationLink with isActive has aria-current", () => {
    const { container } = render(
      <PaginationLink href="#" isActive>
        1
      </PaginationLink>,
    );
    const link = container.querySelector("a");
    expect(link?.getAttribute("aria-current")).toBe("page");
  });

  it("PaginationPrevious has aria-label", () => {
    const { container } = render(<PaginationPrevious href="#" />);
    const link = container.querySelector("a");
    expect(link?.getAttribute("aria-label")).toBe("Go to previous page");
  });
});

describe("cn utility (integration with components)", () => {
  it("cn is importable and callable", () => {
    const result = cn("test-class");
    expect(result).toBe("test-class");
  });
});
