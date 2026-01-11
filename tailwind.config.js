/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#E50914",
        dark: "#141414",
        "dark-gray": "#1F1F1F",
      },
    },
  },
  plugins: [],
};
