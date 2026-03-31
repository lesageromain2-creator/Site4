import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2F3E46",
        secondary: "#52796F",
        accent: "#E9D8A6",
        paper: "#F6F1E9",
        ink: "#1B1B1B"
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body: ["var(--font-body)", "serif"]
      },
      fontSize: {
        hero: ["clamp(2.25rem, 5vw, 4rem)", { lineHeight: "1.15" }],
        h1: ["clamp(1.875rem, 4vw, 3rem)", { lineHeight: "1.2" }],
        h2: ["clamp(1.5rem, 3.5vw, 2.25rem)", { lineHeight: "1.25" }],
        h3: ["clamp(1.25rem, 2.5vw, 1.75rem)", { lineHeight: "1.3" }]
      },
      boxShadow: {
        card: "0 6px 30px -10px rgba(47, 62, 70, 0.22)",
        soft: "0 4px 18px rgba(27, 27, 27, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;

