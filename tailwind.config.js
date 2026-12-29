/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f2f5f9",
          100: "#dce4ef",
          700: "#253b5b",
          800: "#192d49",
          900: "#10233f",
          950: "#0a172b",
        },
        verification: {
          50: "#effaf6",
          600: "#08795d",
          700: "#06634d",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
}
