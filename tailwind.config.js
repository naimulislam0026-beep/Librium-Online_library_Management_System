/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f7ff",
          100: "#e0efff",
          200: "#bae0ff",
          300: "#7cc4ff",
          400: "#36a3ff",
          500: "#0d86f5",
          600: "#0069d2",
          700: "#0254aa",
          800: "#06478b",
          900: "#0b3d73"
        }
      },
      boxShadow: {
        soft: "0 6px 20px -8px rgba(13, 134, 245, 0.25)",
        card: "0 4px 14px rgba(15, 23, 42, 0.06)"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"]
      }
    }
  },
  plugins: []
};
