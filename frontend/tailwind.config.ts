import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f0f5ff",
          100: "#e0eaff",
          200: "#c2d5ff",
          300: "#94b6ff",
          400: "#608dff",
          500: "#3b66f5",
          600: "#2547dc",
          700: "#1e37b0",
          800: "#1b308c",
          900: "#0f1e52",
          950: "#0a1338",
        },
        ink: "#0b1633",
        muted: "#64748b",
      },
      boxShadow: {
        card: "0 10px 40px -18px rgba(15, 30, 82, 0.25)",
        float: "0 24px 60px -24px rgba(15, 30, 82, 0.45)",
        soft: "0 4px 20px -8px rgba(15, 30, 82, 0.18)",
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in": {
          "0%": { opacity: "0", transform: "translateX(18px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-9px)" },
        },
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgba(59,102,245,.45)" },
          "70%": { boxShadow: "0 0 0 12px rgba(59,102,245,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(59,102,245,0)" },
        },
        "typing-dot": {
          "0%, 60%, 100%": { transform: "translateY(0)", opacity: ".4" },
          "30%": { transform: "translateY(-4px)", opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up .5s ease-out both",
        "fade-in": "fade-in .4s ease-out both",
        "slide-in": "slide-in .4s ease-out both",
        "scale-in": "scale-in .3s ease-out both",
        float: "float 6s ease-in-out infinite",
        "gradient-pan": "gradient-pan 10s ease infinite",
        "pulse-ring": "pulse-ring 2s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
