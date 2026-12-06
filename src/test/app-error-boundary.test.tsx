import { useEffect } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AppErrorBoundary } from "@/components/AppErrorBoundary";

function BrokenPage(): never {
  throw new Error("Private clinical details must not appear in recovery UI");
}

function BrokenProvider() {
  useEffect(() => { throw new Error("Provider lifecycle failure"); }, []);
  return <div>Provider content</div>;
}

describe("application error recovery", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });
  afterEach(() => {
    cleanup();
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it("keeps healthy children mounted", () => {
    render(<AppErrorBoundary><input aria-label="Clinical input" defaultValue="12" /></AppErrorBoundary>);
    expect(screen.getByRole("textbox")).toHaveValue("12");
  });

  it("contains render failures and removes the failed clinical surface", () => {
    const { container } = render(<AppErrorBoundary><div data-testid="clinical-results">Old results</div><BrokenPage /></AppErrorBoundary>);
    expect(screen.queryByTestId("clinical-results")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reload page" })).toBeEnabled();
    expect(container.textContent).not.toContain("Private clinical details");
    expect(document.activeElement).toBe(screen.getByRole("heading", { level: 1 }));
  });

  it("also contains provider lifecycle failures", () => {
    render(<AppErrorBoundary><BrokenProvider /></AppErrorBoundary>);
    expect(screen.queryByText("Provider content")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reload page" })).toBeEnabled();
  });

  it("offers explicit reload without clearing saved inputs or sessions", () => {
    localStorage.setItem("clinical-saved-input", "12");
    sessionStorage.setItem("recovery-test-session", "retained");
    const reload = vi.fn();
    render(<AppErrorBoundary onReload={reload}><BrokenPage /></AppErrorBoundary>);
    fireEvent.click(screen.getByRole("button", { name: "Reload page" }));
    expect(reload).toHaveBeenCalledTimes(1);
    expect(localStorage.getItem("clinical-saved-input")).toBe("12");
    expect(sessionStorage.getItem("recovery-test-session")).toBe("retained");
    sessionStorage.removeItem("recovery-test-session");
  });

  it("offers a full home navigation independent of the failed router", () => {
    render(<AppErrorBoundary><BrokenPage /></AppErrorBoundary>);
    expect(screen.getByRole("link", { name: "Return home" })).toHaveAttribute("href", "/home");
  });
});