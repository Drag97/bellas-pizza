import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'pizza-red': '#C41E3A',
        'pizza-dark': '#8B0000',
        'pizza-cream': '#FFF8F0',
      },
    },
  },
  plugins: [],
};
export default config;
