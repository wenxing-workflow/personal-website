import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { LanguageProvider } from "./i18n.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import "./index.css";
import "./custom.css";

const AppFallback = (
  <div style={{ padding: "4rem 2rem", textAlign: "center", color: "var(--text-secondary)" }}>
    <p>Something went wrong rendering this view.</p>
    <a href="/" style={{ color: "var(--accent-color)", fontWeight: 600 }}>Reload</a>
  </div>
);

// NOTE: no <React.StrictMode>. StrictMode double-mounts effects in dev, which
// recreates/disposes the rapier physics world and crashes the 3D lanyard on
// remount (a known react-three-fiber + rapier issue). Leaving it off keeps
// navigation back to the home page stable.
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <LanguageProvider>
      <ErrorBoundary fallback={AppFallback}>
        <App />
      </ErrorBoundary>
    </LanguageProvider>
  </BrowserRouter>
);
