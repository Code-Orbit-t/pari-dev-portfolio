/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#050816",
        secondary: "#0f172a",
        neonBlue: "#38bdf8",
        neonPurple: "#7c3aed",
      },

      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
        grotesk: ["Space Grotesk", "sans-serif"],
      },

      boxShadow: {
        neon: "0 0 20px rgba(56, 189, 248, 0.35)",
      },

      backgroundImage: {
        gradient:
          "linear-gradient(to right, #38bdf8, #7c3aed)",
      },
    },
  },

  plugins: [],
}