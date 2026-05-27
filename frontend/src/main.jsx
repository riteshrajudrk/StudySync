import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { AppProviders } from "./app/AppProviders";
import "./styles/index.css";

const storedTheme = localStorage.getItem("studysync_theme");
const initialTheme =
  storedTheme === "light" || storedTheme === "dark"
    ? storedTheme
    : window.matchMedia?.("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";

document.documentElement.classList.toggle("dark", initialTheme === "dark");
document.body.classList.toggle("dark", initialTheme === "dark");
document.documentElement.dataset.theme = initialTheme;
document.body.dataset.theme = initialTheme;
document.documentElement.style.colorScheme = initialTheme;
document.body.style.colorScheme = initialTheme;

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
