/** @type {import('tailwindcss').Config} */
import daisyui from 'daisyui'
export default {
  content: ["./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",],
  theme: {
    fontFamily: {
      'oswald': 'Oswald'
    },
    extend: {
      colors: {
        color1: "#03AED2",
        color2: "#68D2E8",
        color3: "#FDDE55",
        color4: "#FEEFAD",
      },
    },
  },
  plugins: [
    daisyui
  ],
}

