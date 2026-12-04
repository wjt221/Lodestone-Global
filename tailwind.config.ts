import type { Config } from "tailwindcss";

/**
 * Lodestone design tokens.
 *
 * Navy and white remain the brand. Tonal variation comes from two neutral
 * grounds (cool `mist`, warm `paper`) and one restrained accent per business,
 * used for thin rules, markers and data visualisation -- never for large fills.
 * Every accent clears WCAG AA (>= 5.6:1) on white, mist and paper; the `-soft`
 * variants are for use on navy only (>= 8:1).
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.ts"],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1440px",
    },
    extend: {
      colors: {
        navy: "#07192B",
        ink: "#10243A",
        slate: "#526478",
        line: "#D5DDE5",
        mist: "#EEF3F7",
        paper: "#F4F2ED",
        "on-navy": "#C9D6E2",
        accent: {
          global: "#2F5F86",
          e3: "#24675F",
          capital: "#7A5A32",
          lfa: "#3F5A47",
          "global-soft": "#9DC0DD",
          "e3-soft": "#8FCFC4",
          "capital-soft": "#D9B98A",
          "lfa-soft": "#AFCBB5",
        },
        // Legacy tokens kept for pages and components that still reference them.
        ivory: "#FFFFFF",
        parchment: "#E8EFF5",
        "navy-light": "#10243A",
        stone: "#526478",
        "stone-light": "#D5DDE5",
        charcoal: "#10243A",
        brass: "#A8BDCF",
        "brass-ink": "#42617A",
        "brass-light": "#C1CFDD",
      },
      fontFamily: {
        serif: ["var(--font-display)", "Georgia", "Cambria", "serif"],
        sans: ["var(--font-body)", "Helvetica Neue", "Arial", "sans-serif"],
      },
      fontSize: {
        // Deliberately smaller than the previous scale: confident, not shouting.
        "display-1": ["clamp(2.35rem, 4.1vw, 3.9rem)", { lineHeight: "1.04", letterSpacing: "-0.018em" }],
        "display-2": ["clamp(1.85rem, 2.9vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.014em" }],
        "display-3": ["clamp(1.4rem, 1.9vw, 1.85rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        stat: ["clamp(3.4rem, 6.4vw, 6rem)", { lineHeight: "0.9", letterSpacing: "-0.03em" }],
      },
      maxWidth: {
        container: "1360px",
        prose: "42rem",
      },
      letterSpacing: {
        widest2: "0.18em",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
