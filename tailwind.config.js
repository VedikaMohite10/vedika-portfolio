export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-elevated": "var(--bg-elevated)",
        surface: "var(--surface)",
        "surface-hover": "var(--surface-hover)",
        line: "var(--line)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        soft: "var(--soft)",
        violet: {
          glow: "#8b5cf6",
          soft: "#a855f7",
          bright: "#c084fc",
        },
        indigo: {
          brand: "#6366f1",
        },
        cyan: {
          glow: "#60a5fa",
          soft: "#38bdf8",
        },
      },
      fontFamily: {
        hero: ['"Sora"', '"Space Grotesk"', "system-ui", "sans-serif"],
        display: ['"Space Grotesk"', '"Sora"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        "glow-violet": "0 0 32px -8px rgba(139, 92, 246, 0.55)",
        "glow-cyan": "0 0 28px -8px rgba(96, 165, 250, 0.45)",
        "card-dark": "0 20px 50px -20px rgba(0, 0, 0, 0.65)",
      },
      keyframes: {
        driftSlow: {
          "0%, 100%": { transform: "translate3d(0px, 0px, 0)" },
          "50%": { transform: "translate3d(18px, -14px, 0)" },
        },
        driftReverse: {
          "0%, 100%": { transform: "translate3d(0px, 0px, 0)" },
          "50%": { transform: "translate3d(-16px, 12px, 0)" },
        },
        floatSubtle: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        "drift-slow": "driftSlow 18s ease-in-out infinite",
        "drift-reverse": "driftReverse 22s ease-in-out infinite",
        "float-subtle": "floatSubtle 6s ease-in-out infinite",
        "spin-slow": "spinSlow 36s linear infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
      },
    },
  },
};
