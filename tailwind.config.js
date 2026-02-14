/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1E40AF", // Deep Blue
          foreground: "#FFFFFF",
        },
        success: {
          DEFAULT: "#10B981", // Green
          foreground: "#FFFFFF",
        },
      },
    },
  },
  plugins: [],
};
