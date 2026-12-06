import { injectMock } from "./lib/wrapper/mock-loader";
injectMock();

import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import { AuthProvider } from "./auth/AuthProvider";
import "./index.css";
import { ThemeProvider } from "./components/ThemeProvider";
import { installResizeObserverWarningGuard } from "./lib/resize-observer-warning";
import { AppErrorBoundary } from "./components/AppErrorBoundary";

const disposeResizeObserverGuard = installResizeObserverWarningGuard();
if (import.meta.hot) import.meta.hot.dispose(disposeResizeObserverGuard);

const root = document.getElementById("root");
if (!root) throw new Error("Application root element is missing");
createRoot(root).render(
  <AppErrorBoundary>
  <HelmetProvider>
    <ThemeProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ThemeProvider>
  </HelmetProvider>
  </AppErrorBoundary>
);
