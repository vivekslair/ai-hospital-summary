/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        hospital: {
          50: "#eff8ff",
          100: "#d9efff",
          200: "#bce3ff",
          300: "#8ed1ff",
          400: "#59b4f7",
          500: "#2f96e8",
          600: "#1878c9",
          700: "#1461a3",
          800: "#155284",
          900: "#17466d"
        }
      },
      boxShadow: {
        soft: "0 12px 30px rgba(16, 76, 128, 0.08)"
      }
    }
  },
  plugins: []
};
