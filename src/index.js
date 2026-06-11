import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

/**
 * O .StrictMode é para realizar verificações extras,
 * Exemplo: se estiver usando uma função nativa do React
 * que foi depreciada ele vai mostrar um warning.
 */
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);