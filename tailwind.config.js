/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#F7F6F2',
        secondary: '#242424',
        accent: '#A67C52',
        'accent-dark': '#8C6540',
        'accent-light': '#C4A07A',
        surface: '#FFFFFF',
        ink: '#333333',
        muted: '#6E6B65',
        border: '#E6E2DA',
      },
      fontFamily: {
        serif: ['"Averia Serif Libre"', 'Georgia', 'serif'],
        sans: ['"Helvetica Now Display"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(36, 36, 36, 0.08)',
        'elevated': '0 20px 50px -15px rgba(36, 36, 36, 0.14)',
      },
      letterSpacing: {
        'editorial': '0.18em',
      }
    },
  },
  plugins: [],
};

