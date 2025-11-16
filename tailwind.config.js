/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      animation: {
        "spin-slow": "spin 4s linear infinite", // Adjust "4s" for slower or faster spin
      },
    },
  },
  plugins: [],
};
