/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        appbg: "rgb(var(--app-bg) / <alpha-value>)",
        appsurface: "rgb(var(--app-surface) / <alpha-value>)",
        appcard: "rgb(var(--app-card) / <alpha-value>)",
        appmutedsurface: "rgb(var(--app-muted-surface) / <alpha-value>)",
        appborder: "rgb(var(--app-border) / <alpha-value>)",
        apptext: "rgb(var(--app-text) / <alpha-value>)",
        appsecondary: "rgb(var(--app-secondary) / <alpha-value>)",
        appmuted: "rgb(var(--app-muted) / <alpha-value>)",
        appaccent: "rgb(var(--app-accent) / <alpha-value>)",
        appoverlay: "rgb(var(--app-overlay) / <alpha-value>)",
        brand: {
          50: "#f3f7ff",
          100: "#e8f0ff",
          200: "#c5d7ff",
          300: "#9ab7ff",
          400: "#6990ff",
          500: "#496ff1",
          600: "#3558d4",
          700: "#2f47a8",
          800: "#2b3d85",
          900: "#26356c",
          950: "#101728"
        },
        mint: "#71f4c8",
        peach: "#ffb992",
        gold: "#f8da74"
      },
      boxShadow: {
        panel: "0 20px 60px rgba(16, 23, 40, 0.12)"
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};
