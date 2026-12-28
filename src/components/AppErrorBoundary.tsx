import { Component, useEffect, useRef, type ReactNode } from "react";
import { Home, RefreshCw, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AppErrorBoundaryProps {
  children: ReactNode;
  onReload?: () => void;
}

function ErrorRecoveryScreen({ onReload }: { onReload: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-6 text-foreground">
      <section aria-labelledby="app-error-heading" className="w-full max-w-lg space-y-6">
        <div className="flex items-center gap-3 text-destructive">
          <TriangleAlert aria-hidden="true" className="h-7 w-7 shrink-0" />
          <span className="font-heading text-sm font-semibold">Clinical tools</span>
        </div>
        <div className="space-y-3">
          <h1 id="app-error-heading" ref={headingRef} tabIndex={-1} className="font-heading text-2xl font-semibold focus:outline-none">
            Something went wrong
          </h1>
          <p className="text-muted-foreground">
            This page stopped unexpectedly. Reload it to try again, or return to the home page.
          </p>
          <p className="text-sm text-muted-foreground">
            Unsaved entries may need to be entered again. Check your inputs and calculated results before using them for clinical decisions.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button onClick={onReload}><RefreshCw aria-hidden="true" />Reload page</Button>
          <Button variant="outline" asChild>
            <a href="/home"><Home aria-hidden="true" />Return home</a>
          </Button>
        </div>
        <p className="border-t border-border pt-4 text-sm text-muted-foreground">
          If the problem continues, use your usual clinical reference while this tool is unavailable.
        </p>
      </section>
    </main>
  );
}

/** Covers providers as well as routes; recovery never clears stored inputs or sessions. */
export class AppErrorBoundary extends Component<AppErrorBoundaryProps, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <ErrorRecoveryScreen onReload={this.props.onReload ?? (() => window.location.reload())} />;
    }
    return this.props.children;
  }
}