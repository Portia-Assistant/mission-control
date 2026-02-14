/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'rgb(8, 8, 8)',
        foreground: 'rgb(245, 245, 245)',
        primary: {
          DEFAULT: 'rgb(21, 112, 106)', // Forest green from Sequoia
          foreground: 'rgb(255, 255, 255)',
        },
        secondary: {
          DEFAULT: 'rgb(143, 62, 12)', // Clay from Sequoia
          foreground: 'rgb(255, 255, 255)',
        },
        muted: {
          DEFAULT: 'rgb(201, 194, 173)', // Stone
          foreground: 'rgb(64, 64, 64)',
        },
        accent: {
          DEFAULT: 'rgb(21, 112, 106)',
          foreground: 'rgb(255, 255, 255)',
        },
        card: {
          DEFAULT: 'rgb(255, 255, 255)',
          foreground: 'rgb(8, 8, 8)',
        },
        border: 'rgb(255, 255, 255)',
      },
      borderRadius: {
        'glass': '16px',
        'card': '16px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
