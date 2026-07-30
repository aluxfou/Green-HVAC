import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Trust anchor — deep evergreen
        pine: {
          DEFAULT: "#0C3B2A",
          light: "#145239",
          deep: "#07241A",
        },
        // Brand accent — used sparingly for icons/graphics
        leaf: {
          DEFAULT: "#2FA96A",
          dark: "#1E7A46", // small text links on white — AA compliant
          soft: "#E9F6EE",
        },
        // Conversion color — reserved for CTAs and the $199 offer
        amber: {
          DEFAULT: "#F5A524",
          hover: "#E99B12",
        },
        cloud: "#FAFAF8",
      },
      fontFamily: {
        display: ["var(--font-archivo)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "1.25rem",
        cta: "0.875rem",
      },
      boxShadow: {
        card: "0 1px 3px rgba(12,59,42,0.06), 0 8px 24px rgba(12,59,42,0.07)",
        lift: "0 4px 6px rgba(12,59,42,0.05), 0 16px 40px rgba(12,59,42,0.12)",
        cta: "0 4px 14px rgba(245,165,36,0.4)",
        "cta-hover": "0 6px 20px rgba(245,165,36,0.5)",
      },
      maxWidth: {
        page: "72rem",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "none" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.97)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.21,0.6,0.35,1) both",
        "scale-in": "scale-in 0.7s cubic-bezier(0.21,0.6,0.35,1) 0.15s both",
      },
    },
  },
  plugins: [],
};
export default config;
