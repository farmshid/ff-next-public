// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
   darkMode: 'class',
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        vazir: ['var(--font-vazir)'], // مهم
        inter: ['var(--font-inter)'],
      },
       colors: {
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        background: 'var(--color-background)',
        foreground: 'var(--color-foreground)',
        text: 'var(--color-text)',
        card: 'var(--color-card)',
        input: 'var(--color-input)',
        border: 'var(--color-border)',
        muted: 'var(--color-muted)',
        accent: 'var(--color-accent)',
        destructive: 'var(--color-destructive)',
      },
    },
  },
  plugins: [],
};

export default config;
