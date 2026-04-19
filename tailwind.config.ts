import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
      },
      fontSize: {
        "preset-1": [
          "40px",
          { lineHeight: "1.2", letterSpacing: "0", fontWeight: "700" },
        ],
        "preset-1-tablet": [
          "32px",
          { lineHeight: "1.2", letterSpacing: "0", fontWeight: "700" },
        ],
        "preset-1-mobile": [
          "24px",
          { lineHeight: "1.2", letterSpacing: "0", fontWeight: "700" },
        ],
        "preset-2": [
          "24px",
          { lineHeight: "1.2", letterSpacing: "0", fontWeight: "600" },
        ],
        "preset-3": [
          "20px",
          { lineHeight: "1.2", letterSpacing: "0", fontWeight: "600" },
        ],
        "preset-4-semibold": [
          "16px",
          { lineHeight: "1.2", letterSpacing: "0", fontWeight: "600" },
        ],
        "preset-4-medium": [
          "16px",
          { lineHeight: "1.2", letterSpacing: "0", fontWeight: "500" },
        ],
        "preset-4": [
          "16px",
          { lineHeight: "1.4", letterSpacing: "0", fontWeight: "400" },
        ],
        "preset-5-medium": [
          "14px",
          { lineHeight: "1.4", letterSpacing: "0", fontWeight: "500" },
        ],
        "preset-5": [
          "14px",
          { lineHeight: "1.4", letterSpacing: "0", fontWeight: "400" },
        ],
        "preset-6": [
          "12px",
          { lineHeight: "1.3", letterSpacing: "-0.03em", fontWeight: "500" },
        ],
      },
      spacing: {
        0: "0px",
        25: "2px",
        50: "4px",
        75: "6px",
        100: "8px",
        125: "10px",
        150: "12px",
        200: "16px",
        250: "20px",
        300: "24px",
        400: "32px",
        500: "40px",
        600: "48px",
        800: "64px",
        1000: "80px",
        1200: "96px",
        1400: "112px",
        1600: "128px",
        1800: "140px",
      },
      borderRadius: {
        0: "0px",
        4: "4px",
        6: "6px",
        8: "8px",
        10: "10px",
        12: "12px",
        16: "16px",
        20: "20px",
        24: "24px",
        full: "999px",
      },
      boxShadow: {
        primary: "2px 2px 0px 0px #000000",
        focus: "2px 2px 0px 0px #5072C7",
        error: "2px 2px 0px 0px #E11966",
      },
      colors: {
        neutral: {
          0: "#FFFFFF",
          100: "#F7F3F0",
          600: "#6D5B4D",
          900: "#2E1401",
        },
        yellow: {
          500: "#F8CB46",
        },
        blue: {
          400: "#92ADEB",
          600: "#5072C7",
        },
        teal: {
          400: "#47D9C9",
        },
        pink: {
          400: "#FC8AE5",
          500: "#F073A3",
          700: "#E11966",
        },
      },
    },
  },
  plugins: [],
};

export default config;
