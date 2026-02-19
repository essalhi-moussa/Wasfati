/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#c8522a",
          dark: "#a03f1f",
          light: "#f0a882",
        },
        cream: "#fdf8f3",
        sand: "#f7f0e6",
        border: "#e8d9c8",
        "text-muted": "#6b5744",
      },
      fontFamily: {
        heading: ['"Playfair Display"', "Georgia", "serif"],
        body: ["Tajawal", "sans-serif"],
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.4s ease forwards",
      },
    },
  },
  plugins: [],
};
