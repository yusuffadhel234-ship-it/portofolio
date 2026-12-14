/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cyber: { background: "#050816", surface: "#0b1226", cyan: "#00f0ff", purple: "#8b5cf6", green: "#22ff88" }
      }
    }
  },
  plugins: []
};
