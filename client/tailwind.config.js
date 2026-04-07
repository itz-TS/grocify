/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#84C225",
        secondary: "#F15F22",
        dark: "#1E1E1E",
        light: "#F5F5F5",
      },
    },
  },
  plugins: [],
}
