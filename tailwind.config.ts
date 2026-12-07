import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        grove: "var(--grove)",
        "grove-deep": "var(--grove-deep)",
        leaf: "var(--leaf)",
        moss: "var(--moss)",
        cream: "var(--cream)",
        "cream-soft": "var(--cream-soft)",
        ink: "var(--ink)",
        mist: "var(--mist)",
      },
      fontFamily: {
        script: ["var(--font-script)", "cursive"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grove-wash":
          "radial-gradient(ellipse 75% 50% at 10% 0%, rgba(47,107,61,0.28), transparent 55%), radial-gradient(ellipse 60% 45% at 90% 10%, rgba(243,237,224,0.06), transparent 50%), linear-gradient(180deg, #071f0e 0%, #0a2f16 55%, #0d1a10 100%)",
        "cream-field":
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(10,47,22,0.06), transparent 55%), linear-gradient(180deg, #f3ede0 0%, #e8e0d0 100%)",
        "hero-veil":
          "linear-gradient(165deg, rgba(7,31,14,0.55) 0%, rgba(10,47,22,0.35) 40%, rgba(7,31,14,0.82) 100%)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "soft-pulse": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(243,237,224,0.28)" },
          "50%": { boxShadow: "0 0 0 14px rgba(243,237,224,0)" },
        },
        breathe: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.05)" },
        },
        "ink-draw": {
          "0%": { opacity: "0", letterSpacing: "0.18em" },
          "100%": { opacity: "1", letterSpacing: "0.28em" },
        },
      },
      animation: {
        rise: "rise 0.95s ease-out both",
        "rise-delay": "rise 0.95s ease-out 0.16s both",
        "rise-delay-2": "rise 0.95s ease-out 0.32s both",
        "soft-pulse": "soft-pulse 2.8s ease-out infinite",
        breathe: "breathe 22s ease-in-out alternate infinite",
        "ink-draw": "ink-draw 1.2s ease-out 0.4s both",
      },
    },
  },
  plugins: [],
} satisfies Config;
