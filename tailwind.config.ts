import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1e40af",
        "primary-light": "#3b82f6",
        "primary-dark": "#1e3a8a",
        accent: "#0d9488",
        "accent-light": "#14b8a6",
        "accent-dark": "#0f766e",
        background: "#ffffff",
        "background-dark": "#0f172a",
        foreground: "#1f2937",
        "foreground-dark": "#f3f4f6",
        card: "#f9fafb",
        "card-dark": "#1e293b",
        muted: "#e5e7eb",
        "muted-dark": "#334155",
        border: "#e5e7eb",
        "border-dark": "#334155",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in",
        "slide-up": "slideUp 0.5s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
