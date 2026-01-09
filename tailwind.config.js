/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./pages/**/*.{js,ts,jsx,tsx}"],
    theme: {
      extend: {
        colors: {
          primary: "#8B0000", // Default dark red for location-based colors
        },
      },
    },
    plugins: [],
  };
  