import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-cyan-purple":
          "linear-gradient(to right, #06b6d4, #a855f7)",
      },
    },
  },
  plugins: [],
};

export default config;
