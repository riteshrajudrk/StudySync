import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { AppProviders } from "./app/AppProviders";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppProviders>
        <App />
        <Toaster position="top-right" toastOptions={{ className: "text-sm" }} />
      </AppProviders>
    </BrowserRouter>
  </React.StrictMode>
);
