/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#121110",
        charcoalSoft: "#1b1918",
        cream: "#f4ede3",
        creamMuted: "#d6c8b8",
        roseGold: "#b77772",
        roseGoldSoft: "#c99792",
      },
      fontFamily: {
        sans: ["Manrope", "Segoe UI", "sans-serif"],
        display: ["Bodoni Moda", "Times New Roman", "serif"],
      },
      keyframes: {
        fadeSlide: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeSlide: "fadeSlide 500ms ease",
      },
    },
  },
  plugins: [],
};
