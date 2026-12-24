import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/main.scss";
import Routes from "./router/Routes";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Routes />
  </StrictMode>
);
