import type { Config } from "tailwindcss";

export default <Partial<Config>>{
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        border: "rgb(var(--color-border) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        "surface-strong": "rgb(var(--color-surface-strong) / <alpha-value>)",
        "surface-muted": "rgb(var(--color-surface-muted) / <alpha-value>)",
        foreground: "rgb(var(--color-foreground) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        primary: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81"
        },
        accent: {
          cyan: "#22d3ee",
          purple: "#a78bfa",
          success: "#22c55e",
          danger: "#ef4444",
          warning: "#f59e0b"
        }
      },
      boxShadow: {
        soft: "0 14px 40px -24px rgba(15, 23, 42, 0.28)",
        glow: "0 0 0 1px rgba(99, 102, 241, 0.18), 0 18px 40px -24px rgba(99, 102, 241, 0.55)",
        panel: "0 10px 30px -18px rgba(15, 23, 42, 0.22)"
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at top left, rgba(99, 102, 241, 0.22), transparent 38%), radial-gradient(circle at top right, rgba(34, 211, 238, 0.16), transparent 28%), linear-gradient(135deg, rgba(255, 255, 255, 0.94), rgba(248, 250, 252, 0.92))",
        "dark-hero":
          "radial-gradient(circle at top left, rgba(129, 140, 248, 0.18), transparent 32%), radial-gradient(circle at top right, rgba(34, 211, 238, 0.12), transparent 26%), linear-gradient(145deg, rgba(15, 23, 42, 0.92), rgba(2, 6, 23, 0.96))",
        "button-gradient": "linear-gradient(135deg, #6366f1, #8b5cf6 60%, #22d3ee)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shine: "shine 4s linear infinite",
        pulseSoft: "pulseSoft 2.8s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        shine: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" }
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" }
        }
      }
    }
  }
};
