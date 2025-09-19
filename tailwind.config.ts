// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}", // keep if you add a top-level /components
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT:  "#F97316", // primary orange
          dark:     "#EF4444", // warm support
          light:    "#FDBA74", // soft accent
          secondary:"#7C3AED", // violet (gradient pair)
        },
      },

      /* ------- Motion (no particles) ------- */
      keyframes: {
        glowPulse: {
          "0%,100%": { opacity: "0.55", filter: "blur(0px)" },
          "50%":     { opacity: "0.95", filter: "blur(0.5px)" },
        },
        gradientX: {
          "0%":   { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
        marquee: {
          "0%":   { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-6px)" },
        },
      },
      animation: {
        glow:           "glowPulse 4s ease-in-out infinite",
        "gradient-pan": "gradientX 8s ease-in-out infinite alternate",
        marquee:        "marquee 18s linear infinite",
        float:          "float 8s ease-in-out infinite",
      },

      /* ------- Helpers ------- */
      backgroundSize: {
        "200": "200% 200%",
      },
      borderRadius: {
        xl:  "1rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(0,0,0,0.18)",
      },
    },
  },
  plugins: [],
};

export default config;