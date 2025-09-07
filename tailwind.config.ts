import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        roseSoft: "#ffd1dc",
        roseDeep: "#ff3d84",
        roseMid: "#ff6fa3"
      },
      boxShadow: {
        'heart': '0 10px 30px rgba(255,61,132,0.25)'
      }
    },
  },
  plugins: [],
};
export default config;
