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
        canvas: "#FAF7F2",
        surface: "#FFFDF9",
        burgundy: {
          50: "#FDF2F4",
          100: "#FCE7EB",
          200: "#F7C3CC",
          300: "#F09FA9",
          400: "#E36173",
          500: "#D33049",
          600: "#A92137",
          700: "#8C2D40",
          800: "#681B2B",
          900: "#4B121E",
          950: "#2F0811",
        },
        gold: {
          50: "#FDFBF5",
          100: "#FCF7EB",
          200: "#F8ECCB",
          300: "#F2DEAB",
          400: "#E5C06B",
          500: "#D4AF37",
          600: "#C59B27",
          700: "#9A7618",
          800: "#7A5C14",
          900: "#4F3B0A",
        },
        brandText: {
          primary: "#231F20",
          secondary: "#6C625B",
          muted: "#9E948C",
        },
        brandBorder: "#EAE2D8",
        brandDivider: "#F3ECE3",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "sans-serif"],
        script: ["var(--font-alex)", "cursive"],
      },
      boxShadow: {
        subtle: "0 2px 10px rgba(104, 27, 43, 0.04)",
        card: "0 4px 20px rgba(35, 31, 32, 0.05)",
        hover: "0 10px 30px rgba(104, 27, 43, 0.08)",
        modal: "0 20px 40px rgba(47, 8, 17, 0.16)",
      },
    },
  },
  plugins: [],
};
export default config;
