/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
      extend: {
        animation: {
          'bounce': 'bounce 1s infinite',
          'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        },
        colors: {
          purple: {
            50: '#faf5ff',
            100: '#f3e8ff',
            500: '#8b5cf6',
            600: '#7c3aed',
            700: '#6d28d9',
          },
          pink: {
            50: '#fdf2f8',
            100: '#fce7f3',
            500: '#ec4899',
            600: '#db2777',
            700: '#be185d',
          }
        }
      },
    },
    plugins: [],
  }