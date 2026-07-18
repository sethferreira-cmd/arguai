import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        base: "#0B0D10",
        surface: "#14171C",
        elevated: "#1C2026",
        border: "#262B33",
        ink: "#F4F1EA",
        muted: "#8A9099",
        gold: {
          DEFAULT: "#E8A33D",
          dim: "#9C7232",
        },
        indigo: {
          DEFAULT: "#6E7CF6",
          dim: "#4A52A8",
        },
        success: "#4ADE80",
        danger: "#F87171",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "bubble-in": {
          "0%": { opacity: "0", transform: "translateY(10px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "pulse-dot": {
          "0%, 80%, 100%": { transform: "scale(0.6)", opacity: "0.4" },
          "40%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s ease-out",
        "bubble-in": "bubble-in 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        "pulse-dot": "pulse-dot 1.4s infinite ease-in-out",
      },
    },
  },
  plugins: [],
} satisfies Config;
