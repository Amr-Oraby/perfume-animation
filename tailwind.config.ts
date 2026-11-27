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
        orange: {
          DEFAULT: "#e94e1b",
          primary: "#e94e1b",
        },
        borderCol: {
          DEFAULT: "#762530",
        },
        cream: {
          DEFAULT: "#fdf3eb",
          bg: "#fdf3eb",
        },
        amber: {
          yellow: "#f39200",
        },
        agrumea: {
          orange: "#e94e1b",
          maroon: "#762530",
          cream: "#fdf3eb",
          yellow: "#f39200",
        }
      },
      fontFamily: {
        serif: ["var(--font-serif)", "ivymode", "Iowan Old Style", "Palatino Linotype", "serif"],
        sans: ["var(--font-sans)", "ivystyle-sans", "Avenir Next", "Helvetica Neue", "sans-serif"],
      },
      borderRadius: {
        agrumea: "15px",
      },
      screens: {
        xs: "480px",
      },
    },
  },
  plugins: [],
};

export default config;

