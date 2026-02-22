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
        wealthup: {
          primary: "#00B4D8", // Figma teal-cyan
          "score-start": "#FF6B35", // Score arc start color
          "score-end": "#FF4757", // Score arc end color  
          "green-light": "#E8F5E8", // Light green backgrounds
          "green-dark": "#2D7738", // Dark green text
          "blue-light": "#E3F2FD", // Light blue backgrounds
          "blue-primary": "#1976D2", // Primary blue
          "gray-light": "#F8F9FA", // Light gray background
          "card-bg": "#F8FAFC", // Figma Frame 95 background
          "gray-medium": "#6C757D", // Medium gray text
          "gray-dark": "#343A40", // Dark gray text
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
