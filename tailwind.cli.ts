import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        'riu-red': '#E4002B', // Surgical Figma Red
        'text-black': '#1C274C', // Surgical Figma Dark Blue/Black
        'text-dark-gray': '#4A4A4A',
        'text-meta-gray': '#757575',
        'text-body-gray': '#4B5563',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      spacing: {
        '16': '4rem', // 64px
        '20': '5rem', // 80px
        '24': '6rem', // 96px - Desktop vertical padding
        '30': '7.5rem', // 120px
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'card': '16px', // Figma Hero card radius
      },
      boxShadow: {
        'card': '0 4px 12px rgba(0, 0, 0, 0.08)',
        'hero': '0 8px 24px rgba(0, 0, 0, 0.12)', // Soft drop shadow for Hero card
      },
      screens: {
        'sm': '460px',  // Mobile
        'md': '768px',  // Tablet (Vertical Hero)
        'lg': '1200px', // Small Desktop (Horizontal check?)
        'xl': '1875px', // Official Desktop (Horizontal Hero)
      },
      gap: {
        '8': '2rem',    // 32px - Desktop gap
        '6': '1.5rem',  // 24px - Tablet gap
        '4': '1rem',    // 16px - Mobile gap
      }
    },
  },
  plugins: [],
} satisfies Config;
