/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        forest: {
          50: "hsl(152 45% 95%)",
          100: "hsl(152 45% 90%)",
          200: "hsl(152 45% 80%)",
          300: "hsl(152 45% 60%)",
          400: "hsl(152 45% 45%)",
          500: "hsl(152 45% 28%)",
          600: "hsl(152 50% 22%)",
          700: "hsl(152 55% 18%)",
        },
        terracotta: {
          50: "hsl(18 50% 95%)",
          100: "hsl(18 50% 90%)",
          200: "hsl(18 45% 75%)",
          300: "hsl(18 45% 65%)",
          400: "hsl(18 45% 55%)",
          500: "hsl(18 50% 45%)",
          600: "hsl(18 55% 38%)",
        },
        slate: {
          50: "hsl(210 35% 95%)",
          100: "hsl(210 35% 90%)",
          200: "hsl(210 35% 80%)",
          300: "hsl(210 35% 65%)",
          400: "hsl(210 35% 55%)",
          500: "hsl(210 35% 45%)",
          600: "hsl(210 40% 35%)",
        },
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'Source Sans 3'", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
