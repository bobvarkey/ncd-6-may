// Browser layout notifications, not thrown exceptions: undelivered observations
// are retried in the next frame. Keep them out of fatal-error overlays while
// leaving actual observer callback exceptions and all other errors untouched.
const RESIZE_OBSERVER_WARNINGS = new Set([
  "ResizeObserver loop completed with undelivered notifications.",
  "ResizeObserver loop limit exceeded",
]);

export function installResizeObserverWarningGuard(target: Window = window) {
  const handleError = (event: ErrorEvent) => {
    if (event.error != null || !RESIZE_OBSERVER_WARNINGS.has(event.message)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  };

  target.addEventListener("error", handleError, true);
  return () => target.removeEventListener("error", handleError, true);
}