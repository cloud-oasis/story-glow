import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { Route } from "./routes/index";

const Index = (Route as unknown as { options: { component: React.ComponentType } }).options.component;
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Index />
  </StrictMode>,
);
