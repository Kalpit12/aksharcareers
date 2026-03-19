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
        navy: {
          dark: "#06162E",
          base: "#071B34",
        },
        teal: {
          DEFAULT: "#20C997",
          light: "#2DD4A7",
          dark: "#1AB885",
        },
        orange: {
          DEFAULT: "#FF8A3D",
          light: "#FF9F5C",
          dark: "#E6752A",
        },
        text: {
          primary: "#EAF2FF",
          secondary: "#A9B7D0",
        },
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        "glow-teal": "0 0 20px rgba(32, 201, 151, 0.3)",
        "glow-orange": "0 0 20px rgba(255, 138, 61, 0.3)",
        "soft": "0 4px 20px rgba(0, 0, 0, 0.1)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
