import { describe, it, expect, vi, beforeAll, afterAll } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";

import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "../components/ui/sidebar";

// jsdom does not implement window.matchMedia, so provide a stub.
function createMatchMedia(width: number) {
  return (query: string): MediaQueryList =>
    ({
      matches: query.includes(String(width)),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}

// Pre-define innerWidth so useIsMobile sees a desktop viewport (> 768px).
const originalInnerWidth = window.innerWidth;
beforeAll(() => {
  Object.defineProperty(window, "innerWidth", {
    writable: true,
    configurable: true,
    value: 1024,
  });
  window.matchMedia = createMatchMedia(1024) as typeof window.matchMedia;
});
afterAll(() => {
  Object.defineProperty(window, "innerWidth", {
    writable: true,
    configurable: true,
    value: originalInnerWidth,
  });
});

/** Dummy consumer component that reads sidebar context via useSidebar. */
function SidebarStateReader() {
  const { open, state, toggleSidebar, isMobile } = useSidebar();
  return (
    <div>
      <span data-testid="open-state">{String(open)}</span>
      <span data-testid="sidebar-state">{state}</span>
      <span data-testid="is-mobile">{String(isMobile)}</span>
      <button data-testid="toggle-btn" onClick={toggleSidebar}>
        Toggle
      </button>
    </div>
  );
}

describe("SidebarProvider", () => {
  it("renders children", () => {
    const { container } = render(
      <SidebarProvider>
        <div data-testid="child">Hello</div>
      </SidebarProvider>,
    );
    expect(container.querySelector('[data-testid="child"]')).not.toBeNull();
  });

  it("provides sidebar context to children", () => {
    render(
      <SidebarProvider>
        <SidebarStateReader />
      </SidebarProvider>,
    );
    // When defaultOpen is true (the default), open should be true.
    expect(screen.getByTestId("open-state").textContent).toBe("true");
    expect(screen.getByTestId("sidebar-state").textContent).toBe("expanded");
  });

  it("respects defaultOpen={false}", () => {
    render(
      <SidebarProvider defaultOpen={false}>
        <SidebarStateReader />
      </SidebarProvider>,
    );
    expect(screen.getByTestId("open-state").textContent).toBe("false");
    expect(screen.getByTestId("sidebar-state").textContent).toBe("collapsed");
  });

  it("respects controlled open prop", () => {
    render(
      <SidebarProvider open={false}>
        <SidebarStateReader />
      </SidebarProvider>,
    );
    expect(screen.getByTestId("open-state").textContent).toBe("false");
  });

  it("toggles sidebar state via context", () => {
    render(
      <SidebarProvider defaultOpen={true}>
        <SidebarStateReader />
      </SidebarProvider>,
    );
    expect(screen.getByTestId("open-state").textContent).toBe("true");

    fireEvent.click(screen.getByTestId("toggle-btn"));

    expect(screen.getByTestId("open-state").textContent).toBe("false");
    expect(screen.getByTestId("sidebar-state").textContent).toBe("collapsed");
  });

  it("calls onOpenChange when controlled", () => {
    let lastValue = true;
    const handleOpenChange = (open: boolean) => {
      lastValue = open;
    };

    render(
      <SidebarProvider open={true} onOpenChange={handleOpenChange}>
        <SidebarStateReader />
      </SidebarProvider>,
    );

    fireEvent.click(screen.getByTestId("toggle-btn"));
    expect(lastValue).toBe(false);
  });

  it("renders Sidebar subcomponents without errors", () => {
    const { container } = render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Main</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>Dashboard</SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <main>
          <SidebarTrigger />
          <p>Content</p>
        </main>
      </SidebarProvider>,
    );

    // SidebarTrigger renders a button
    const button = container.querySelector("button");
    expect(button).not.toBeNull();

    // SidebarTrigger includes accessible label
    expect(container.textContent).toContain("Toggle Sidebar");

    // Sidebar content rendered
    expect(container.textContent).toContain("Dashboard");
    expect(container.textContent).toContain("Content");
  });

  it("SidebarProvider and Sidebar are callable functions", () => {
    expect(typeof SidebarProvider).toBe("function");
    expect(typeof Sidebar).toBe("function");
    expect(typeof SidebarTrigger).toBe("function");
    expect(typeof SidebarContent).toBe("function");
    expect(typeof SidebarGroup).toBe("function");
    expect(typeof SidebarGroupLabel).toBe("function");
    expect(typeof SidebarMenu).toBe("function");
    expect(typeof SidebarMenuItem).toBe("function");
    expect(typeof SidebarMenuButton).toBe("function");
    expect(typeof useSidebar).toBe("function");
  });
});

describe("useSidebar", () => {
  it("throws when used outside SidebarProvider", () => {
    // Suppress console.error for the expected throw
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    function BadConsumer() {
      useSidebar();
      return null;
    }

    expect(() => render(<BadConsumer />)).toThrow(
      "useSidebar must be used within a SidebarProvider.",
    );

    consoleSpy.mockRestore();
  });

  it("returns context when used within SidebarProvider", () => {
    function GoodConsumer() {
      const { open } = useSidebar();
      return <span data-testid="open">{String(open)}</span>;
    }

    render(
      <SidebarProvider defaultOpen={true}>
        <GoodConsumer />
      </SidebarProvider>,
    );

    expect(screen.getByTestId("open").textContent).toBe("true");
  });
});
