import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#fff8ed",
          100: "#ffedcc",
          200: "#ffd894",
          300: "#ffbc55",
          400: "#ff9f1f",
          500: "#f97316",
          600: "#e05a00",
          700: "#b84300",
          800: "#943600",
          900: "#792d00",
        },
      },
      fontFamily: {
        sans: ["var(--font-heebo)", "Heebo", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
