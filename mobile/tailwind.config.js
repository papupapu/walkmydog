/** @type {import('tailwindcss').Config} */
const nativewind = require('nativewind/preset');

module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  presets: [nativewind],
  theme: {
    extend: {
      colors: {
        // Design tokens: natura, amicizia, calore
        primary: {
          50: '#F1F8E9',
          100: '#E3F2D0',
          200: '#C7E6A1',
          300: '#AAD66E',
          400: '#8FC442',
          500: '#7CB330',   // Verde bosco principale
          600: '#659728',
          700: '#4F7420',
          800: '#405D1D',
          900: '#354C1B',
          950: '#1A260E',
        },
        secondary: {
          50: '#FFF8E1',
          100: '#FFF0C1',
          200: '#FFE582',
          300: '#FFDA44',
          400: '#FFD21A',
          500: '#FFC107',   // Ambra calda (collare/sole)
          600: '#D4A006',
          700: '#A87D05',
          800: '#866205',
          900: '#6D5005',
          950: '#3F2602',
        },
        neutral: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0A0A0A',
        },
        surface: {
          light: '#FFFFFF',
          dark: '#1A1A1A',
        },
        background: {
          light: '#F9FAF7',
          dark: '#121212',
        },
      },
      fontFamily: {
        sans: ['System', 'sans-serif'],
        display: ['System', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['40px', { lineHeight: '48px', fontWeight: '700' }],
        'display-md': ['32px', { lineHeight: '40px', fontWeight: '700' }],
        'display-sm': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'heading-lg': ['22px', { lineHeight: '28px', fontWeight: '600' }],
        'heading-md': ['20px', { lineHeight: '28px', fontWeight: '600' }],
        'heading-sm': ['18px', { lineHeight: '24px', fontWeight: '600' }],
        'body-lg': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        'body-sm': ['12px', { lineHeight: '16px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', fontWeight: '500' }],
        'label-md': ['12px', { lineHeight: '16px', fontWeight: '500' }],
        'label-sm': ['11px', { lineHeight: '16px', fontWeight: '500' }],
      },
      spacing: {
        '0': '0',
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '7': '28px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
        '16': '64px',
      },
      borderRadius: {
        'none': '0',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
        'full': '9999px',
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0,0,0,0.08)',
        'card-hover': '0 4px 16px rgba(0,0,0,0.12)',
        'fab': '0 4px 12px rgba(0,0,0,0.15)',
      },
    },
  },
  plugins: [],
};