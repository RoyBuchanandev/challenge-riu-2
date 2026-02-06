import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        'riu-red': '#E30613',
        'text-black': '#000000',
        'text-dark-gray': '#4A4A4A',
        'text-meta-gray': '#757575',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      spacing: {
        '20': '5rem', // 80px
        '30': '7.5rem', // 120px
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
      },
      boxShadow: {
        'card': '0 4px 12px rgba(0, 0, 0, 0.08)',
      },
      screens: {
        'md': '768px',
        'lg': '1200px', // Matches container constraint
        'xl': '1440px',
      }
    },
  },
  plugins: [],
} satisfies Config;
