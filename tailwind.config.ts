import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ["var(--font-syne)"],
        mono: ["var(--font-mono)"],
      },
      colors: {
        bg: "#080b10",
        surface: "#0f1318",
        surface2: "#161c24",
        accent: "#00e5a0",
        accent2: "#0095ff",
        muted: "#7a8898",
        border: "rgba(255,255,255,0.07)",
        border2: "rgba(255,255,255,0.13)",
      },
    },
  },
  plugins: [],
};
export default config;
