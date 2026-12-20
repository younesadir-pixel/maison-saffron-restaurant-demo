import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#12100E",
        espresso: "#181512",
        surface: "#1F1B17",
        "surface-elevated": "#26211C",
        cream: "#F5F0E6",
        sand: "#CFC6B8",
        muted: "#9E9487",
        gold: {
          DEFAULT: "#C89D5C",
          light: "#DDB87A",
          dark: "#A97F40",
        },
        terracotta: "#B86B43",
        border: "#2E2923",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "Cambria", "serif"],
        sans: ["'Inter'", "system-ui", "-apple-system", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #DDB87A 0%, #C89D5C 55%, #A97F40 100%)",
      },
      boxShadow: {
        glow: "0 20px 60px -20px rgba(200, 157, 92, 0.25)",
        card: "0 24px 60px -24px rgba(0, 0, 0, 0.7)",
      },
    },
  },
  plugins: [],
};

export default config;
