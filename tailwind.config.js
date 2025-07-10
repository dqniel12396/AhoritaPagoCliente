/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // TEMA CLARO
        light: {
          background: '#f8f9fa',
          surface: '#ffffff',
          primary: '#0056b3',
          'primary-darker': '#004494',
          accent: '#17a2b8',
          'text-base': '#212529',
          'text-muted': '#495057',
          border: '#ced4da',
        },
        // TEMA OSCURO
        dark: {
          background: '#0d0c1d',
          surface: '#1a1b2d',
          primary: '#00f6ff',
          'primary-darker': '#00d1d9',
          accent: '#ff00e5',
          'text-base': '#e0e7ff',
          'text-muted': '#94a3b8',
          border: '#3f3cbb',
        }
      },
    },
  },
  plugins: [],
}