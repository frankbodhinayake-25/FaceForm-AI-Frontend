/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: '#FFFFFF',
        surface: '#FFFFFF',
        'surface-muted': '#F3F4F6',
        'text-primary': '#1A1A1A',
        'text-secondary': '#6B7280',
        accent: '#5C3AC2',
        'accent-soft': '#EFEAFF',
        success: '#367E50',
        warning: '#D97706',
        danger: '#DC2626',
        border: '#E5E7EB',
        'dark-background': '#121212',
        'dark-surface': '#1C1C1E',
      },
      fontFamily: {
        manrope: ['Manrope'],
        'manrope-medium': ['Manrope_500Medium'],
        'manrope-semibold': ['Manrope_600SemiBold'],
      },
      fontSize: {
        display: ['28px', { lineHeight: '36px' }],
        title: ['22px', { lineHeight: '28px' }],
        body: ['17px', { lineHeight: '24px' }],
        caption: ['15px', { lineHeight: '20px' }],
        micro: ['13px', { lineHeight: '18px' }],
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'base': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
    },
  },
  plugins: [],
};
