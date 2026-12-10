import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// The interface uses the Astryx theme and ./ui.css.
import { App } from "./App";

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
