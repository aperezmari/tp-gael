import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render( //Convierte en HTML asi lo consume en web
  <React.StrictMode>
    <BrowserRouter> {/* Permite navegación entre rutas en la aplicación */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);