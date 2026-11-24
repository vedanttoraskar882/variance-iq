/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060D18',
          900: '#0B1628', // Primary Deep Navy
          800: '#14243D', // Secondary Navy
          700: '#1E355B',
          600: '#2A497A',
        },
        brand: {
          blue: '#2563EB', // Royal Blue
          teal: '#0D9488', // Teal
          accent: '#60A5FA', // Bright Accent Blue
          lightBlue: '#EFF6FF', // Light Blue Background
          softGrey: '#F1F5F9', // Soft Grey
          primaryText: '#0F172A',
          secondaryText: '#64748B',
          border: '#E2E8F0',
          positive: '#16A34A',
          warning: '#D97706',
          risk: '#DC2626',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 25px -5px rgba(37, 99, 235, 0.25)',
        'glow-teal': '0 0 25px -5px rgba(13, 148, 136, 0.25)',
        'card': '0 4px 20px -2px rgba(11, 22, 40, 0.05), 0 2px 6px -1px rgba(11, 22, 40, 0.03)',
        'card-hover': '0 10px 30px -5px rgba(11, 22, 40, 0.1), 0 4px 12px -2px rgba(11, 22, 40, 0.05)',
      }
    },
  },
  plugins: [],
}
