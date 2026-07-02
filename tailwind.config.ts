import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        muted: "#6B7280",
        ice: "#F7FBFF",
        mist: "#EEF8FF",
        sky: "#87CEFA",
        cornflower: "#7AA7FF",
        lavender: "#EAE8FF",
        navy: "#07111F"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        button: ["var(--font-button)", "Poppins", "Inter", "sans-serif"]
      },
      boxShadow: {
        glass: "0 24px 80px rgba(87, 129, 178, 0.16)",
        glow: "0 0 42px rgba(122, 167, 255, 0.36)"
      },
      backgroundImage: {
        "mesh-light":
          "radial-gradient(circle at 12% 18%, rgba(135,206,250,.38), transparent 26%), radial-gradient(circle at 84% 16%, rgba(234,232,255,.55), transparent 24%), linear-gradient(135deg, #ffffff 0%, #f7fbff 50%, #eef8ff 100%)",
        "mesh-dark":
          "radial-gradient(circle at 18% 18%, rgba(122,167,255,.18), transparent 24%), radial-gradient(circle at 82% 8%, rgba(135,206,250,.12), transparent 22%), linear-gradient(135deg, #07111f 0%, #0b1727 55%, #111827 100%)"
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" }
        },
        petal: {
          "0%": { transform: "translate3d(0, -8vh, 0) rotate(0deg)", opacity: "0" },
          "10%": { opacity: ".8" },
          "100%": { transform: "translate3d(18vw, 108vh, 0) rotate(360deg)", opacity: "0" }
        }
      },
      animation: {
        shimmer: "shimmer 12s ease-in-out infinite",
        float: "float 7s ease-in-out infinite",
        petal: "petal 18s linear infinite"
      }
    }
  },
  plugins: [typography]
};

export default config;
