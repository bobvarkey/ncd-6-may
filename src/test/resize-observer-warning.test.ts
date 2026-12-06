import { describe, expect, it, vi } from "vitest";
import { installResizeObserverWarningGuard } from "@/lib/resize-observer-warning";

describe("ResizeObserver browser warning guard", () => {
  it.each([
    "ResizeObserver loop completed with undelivered notifications.",
    "ResizeObserver loop limit exceeded",
  ])("prevents the browser notification from reaching fatal overlays: %s", (message) => {
    const dispose = installResizeObserverWarningGuard();
    const overlay = vi.fn();
    window.addEventListener("error", overlay);
    try {
      const event = new ErrorEvent("error", { message, cancelable: true });
      window.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(true);
      expect(overlay).not.toHaveBeenCalled();
    } finally {
      dispose();
      window.removeEventListener("error", overlay);
    }
  });

  it.each([
    { message: "Uncaught TypeError: calculator failed", error: new TypeError("calculator failed") },
    { message: "ResizeObserver loop completed with undelivered notifications.", error: new Error("callback failed") },
    { message: "ResizeObserver callback failed", error: null },
  ])("preserves real errors: $message", ({ message, error }) => {
    const dispose = installResizeObserverWarningGuard();
    const listener = vi.fn();
    window.addEventListener("error", listener);
    try {
      const event = new ErrorEvent("error", { message, error, cancelable: true });
      window.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(false);
      expect(listener).toHaveBeenCalledOnce();
    } finally {
      dispose();
      window.removeEventListener("error", listener);
    }
  });

  it("removes the guard when disposed", () => {
    const dispose = installResizeObserverWarningGuard();
    dispose();
    const event = new ErrorEvent("error", {
      message: "ResizeObserver loop limit exceeded", cancelable: true,
    });
    window.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });
});