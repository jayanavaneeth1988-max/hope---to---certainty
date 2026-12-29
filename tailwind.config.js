/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './*.{js,ts,jsx,tsx}', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#eef7f7',
          100: '#d7ecec',
          200: '#b0d9da',
          300: '#7fbfc1',
          400: '#4d9da0',
          500: '#2d7d82',
          600: '#1f646b',
          700: '#114B5F',
          800: '#0e3d4e',
          900: '#0a2f3d',
        },
        ember: {
          50: '#fdf3ec',
          100: '#fbe3d2',
          200: '#f6c5a3',
          300: '#efa26e',
          400: '#E86A17',
          500: '#e0620f',
          600: '#c9530a',
          700: '#a84209',
          800: '#86350c',
          900: '#6e2d0d',
        },
        hope: {
          green: '#2E7D32',
          amber: '#F9A825',
          red: '#C62828',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Tamil', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(17, 75, 95, 0.08), 0 4px 16px rgba(17, 75, 95, 0.06)',
        lifted: '0 4px 12px rgba(17, 75, 95, 0.12), 0 12px 32px rgba(17, 75, 95, 0.10)',
      },
    },
  },
  plugins: [],
};
