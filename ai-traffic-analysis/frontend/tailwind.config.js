/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        emerald: {
          500: '#10b981',
          400: '#34d399',
        },
        indigo: {
          500: '#6366f1',
        }
      }
    },
  },
  plugins: [],
};
