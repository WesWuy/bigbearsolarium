import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { captureAttribution, initPixel } from "./lib/tracking";

// Init before render so PageView (fired in route effects) always finds fbq.
captureAttribution();
initPixel();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
