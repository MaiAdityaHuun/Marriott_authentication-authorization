import type { Config } from 'tailwindcss';
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'marriott-navy': '#1C2B4B',
        'marriott-gold': '#C9A84C',
      },
    },
  },
  plugins: [],
} satisfies Config;
