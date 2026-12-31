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
        obsidian: "#080D1A",
        midnight: "#101B32",
        slateDeep: "#192842",
        borderCyber: "#243B5A",
        electric: "#367BFF",
        ice: "#00D9FF",
        cloud: "#EAF2FF",
        silver: "#9AAAC3",
      },
      fontFamily: {
        heading: ["'Space Grotesk'", "system-ui", "sans-serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        card: "14px",
      },
      boxShadow: {
        arctic: "0 10px 30px -15px rgba(2, 6, 23, 0.75)",
        "arctic-hover": "0 16px 40px -16px rgba(54, 123, 255, 0.22)",
        "ice-subtle": "0 0 0 1px rgba(0, 217, 255, 0.25)",
      },
      keyframes: {
        "arctic-drift": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(2%, -1.5%, 0) scale(1.04)" },
        },
        "arctic-drift-reverse": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(-2%, 1.5%, 0) scale(1.03)" },
        },
        "pulse-subtle": {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.95" },
        },
      },
      animation: {
        "arctic-drift": "arctic-drift 28s ease-in-out infinite",
        "arctic-drift-reverse": "arctic-drift-reverse 34s ease-in-out infinite",
        "pulse-subtle": "pulse-subtle 3.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
