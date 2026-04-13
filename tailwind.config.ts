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
        prison: {
          void: "#0a0c10",
          wall: "#12151c",
          rust: "#8b4513",
          iron: "#3d4450",
          neon: "#00f0a0",
          alert: "#ff3366",
          cold: "#4a9eff",
        },
      },
      fontFamily: {
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-space)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        cell: "inset 0 0 40px rgba(0,0,0,0.85), 0 0 0 1px rgba(0,240,160,0.15)",
        bars: "0 0 20px rgba(0,240,160,0.08)",
      },
      animation: {
        scan: "scan 8s linear infinite",
        flicker: "flicker 4s ease-in-out infinite",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        flicker: {
          "0%, 100%": { opacity: "0.85" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
