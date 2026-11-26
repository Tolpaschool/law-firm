/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0E1418",
        black: "#010205",
        surface: "#EEEFF2",
        muted: "#6B6D70",
        line: "#D8D9DC",
        accent: "#D5001C",
      },
      fontFamily: {
        heading: ['"Playfair Display"', "Amiri", "serif"],
        body: ["Inter", "Cairo", "sans-serif"],
      },
    },
  },
  plugins: [],
};