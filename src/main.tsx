import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import CardsBoard from "./components/cardsBoard/cardsBoard";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CardsBoard />
  </StrictMode>,
);
