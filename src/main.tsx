import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

import App from "@/App";
import "@/components/broadsheet/broadsheet.css";

const root = document.getElementById("root")!;

// Hydrate prerendered HTML when present on `/` so first paint is instant.
if (root.hasChildNodes() && window.location.pathname === "/") {
  hydrateRoot(
    root,
    <StrictMode>
      <App />
    </StrictMode>,
  );
} else {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
