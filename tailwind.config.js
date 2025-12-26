/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6F61',
          50: '#FFF0EE',
          100: '#FFE1DD',
          200: '#FFC3BB',
          300: '#FFA599',
          400: '#FF8777',
          500: '#FF6F61',
          600: '#FF4D3D',
          700: '#FF2B19',
          800: '#F41000',
          900: '#D00E00'
        },
        secondary: {
          DEFAULT: '#F8C471',
          50: '#FFFFFF',
          100: '#FFFFFF',
          200: '#FEF3E5',
          300: '#FCE4BE',
          400: '#FAD497',
          500: '#F8C471',
          600: '#F6B449',
          700: '#F4A422',
          800: '#E18C09',
          900: '#BB7408'
        },
        accent: {
          DEFAULT: '#82CFFF',
          50: '#FFFFFF',
          100: '#FFFFFF',
          200: '#E5F4FF',
          300: '#BDE5FF',
          400: '#9FDAFF',
          500: '#82CFFF',
          600: '#4ABBFF',
          700: '#12A7FF',
          800: '#0089DA',
          900: '#006BA8'
        },
        lavender: '#D3C4F1',
        mint: '#A8D5BA',
        background: '#FAFAFA',
        'dark-gray': '#333333',
        'light-gray': '#E5E5E5'
      },
      boxShadow: {
        'hover': '0 8px 30px rgba(0, 0, 0, 0.12)',
      },
      animation: {
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'slide-left': 'slideLeft 0.5s ease-out',
        'slide-right': 'slideRight 0.5s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
        slideLeft: {
          '0%': { transform: 'translateX(-20px)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
        slideRight: {
          '0%': { transform: 'translateX(20px)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};