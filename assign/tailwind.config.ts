import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#05070d",
          900: "#0a0e1a",
          800: "#111629",
          700: "#1a2138",
          600: "#252d4a",
        },
        gold: {
          400: "#f2c879",
          500: "#e8b654",
          600: "#c99a3f",
        },
        teal: {
          400: "#5eead4",
          500: "#2dd4bf",
          600: "#0f9d8e",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(5,7,13,0.9))",
      },
      boxShadow: {
        glow: "0 0 60px -12px rgba(232, 182, 84, 0.35)",
        "glow-teal": "0 0 60px -12px rgba(45, 212, 191, 0.35)",
      },
      animation: {
        "spin-slow": "spin 14s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
