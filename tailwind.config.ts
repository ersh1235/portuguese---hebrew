import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF9F6",
        charcoal: {
          DEFAULT: "#1C1C1E",
          50: "#f5f5f5",
          100: "#e8e8e8",
          800: "#2d2d30",
          900: "#1C1C1E",
        },
        terracotta: {
          50: "#fdf4f2",
          100: "#fbe7e3",
          200: "#f7cecc",
          300: "#f0a8a3",
          400: "#e57870",
          DEFAULT: "#C4533A",
          500: "#C4533A",
          600: "#a33d27",
          700: "#8a3020",
        },
        gold: {
          50: "#fefbec",
          100: "#fdf3c8",
          200: "#fbe790",
          300: "#f9d453",
          DEFAULT: "#D4A017",
          500: "#D4A017",
          600: "#b87f0d",
          700: "#93600e",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        hebrew: ["var(--font-noto)", "system-ui", "sans-serif"],
      },
      backdropBlur: { xs: "2px" },
      animation: {
        "float": "float 3s ease-in-out infinite",
        "spin-slow": "spin 3s linear infinite",
        "recording-pulse": "recording-pulse 1.2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "recording-pulse": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.15)", opacity: "0.7" },
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};

export default config;
