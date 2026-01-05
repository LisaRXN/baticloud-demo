import daisyui from "daisyui";
import tailwindScrollbar from "tailwind-scrollbar";

/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        mypurple: "#834BFB",
        mypurple2: "#A67BFC",
        myzinc: "#193252",
        mygreen: "#65C5A9",
        myred: "#D52346",
        mylightgray: "#F3F3F3",
        mylightgrey: "#F3F7FA",
      },
      fontFamily: {
        montserrat: ["Montserrat Variable", "sans-serif"],
        inter: ["Inter Variable", "sans-serif"],
      },
    },
  },
  animation: {
    gradientMove: "gradientMove 5s ease infinite",
  },
  keyframes: {
    gradientMove: {
      "0%": { backgroundPosition: "0% 50%" },
      "50%": { backgroundPosition: "100% 50%" },
      "100%": { backgroundPosition: "0% 50%" },
    },
  },
  plugins: [daisyui, tailwindScrollbar({ nocompatible: true })],
};

export default config;
