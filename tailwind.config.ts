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
        linen: "var(--linen)",
        ink: "var(--ink)",
        mist: "var(--mist)",
      },
      fontFamily: {
        script: ["var(--font-script)", "cursive"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "Georgia", "serif"],
      },
      backgroundImage: {
        "grove-wash":
          "radial-gradient(ellipse 80% 55% at 15% -10%, rgba(61,107,69,0.35), transparent 55%), radial-gradient(ellipse 50% 40% at 90% 20%, rgba(244,239,228,0.08), transparent 50%), linear-gradient(165deg, #081c0f 0%, #0c2a16 55%, #122016 100%)",
        "cream-wash":
          "radial-gradient(ellipse 70% 50% at 80% 0%, rgba(12,42,22,0.05), transparent 55%), linear-gradient(180deg, #faf7f0 0%, #f4efe4 48%, #ebe3d4 100%)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "soft-pulse": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(244,239,228,0.3)" },
          "50%": { boxShadow: "0 0 0 14px rgba(244,239,228,0)" },
        },
        drift: {
          "0%": { transform: "scale(1) translate3d(0,0,0)" },
          "100%": { transform: "scale(1.07) translate3d(-1.5%, 1%, 0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        rise: "rise 0.9s ease-out both",
        "rise-delay": "rise 0.9s ease-out 0.14s both",
        "rise-delay-2": "rise 0.9s ease-out 0.28s both",
        "soft-pulse": "soft-pulse 2.8s ease-out infinite",
        drift: "drift 22s ease-in-out alternate infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
