import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0f294a",
          blue2: "#1d4ed8",
          green: "#15803d",
          gold: "#d97706",
          dark: "#18191a",
          cardDark: "#242526",
          hoverDark: "#3a3b3c"
        }
      },
      boxShadow: {
        soft: "0 8px 30px rgba(15, 41, 74, 0.08)"
      },
      backgroundImage: {
        "campus-gradient": "linear-gradient(135deg, #0f294a 0%, #1d4ed8 45%, #15803d 100%)"
      }
    }
  },
  plugins: []
};

export default config;
