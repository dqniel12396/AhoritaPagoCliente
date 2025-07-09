/** @type {import('tailwindcss').Config} */
// tailwind.config.js
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html", // Asegúrate de que el HTML principal esté incluido
    "./src/**/*.{js,ts,jsx,tsx}", // Esto escanea todos los archivos .js, .ts, .jsx y .tsx dentro de la carpeta src
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-background)',
        primary: 'var(--color-primary)',
        accent: 'var(--color-accent)',
        text: 'var(--color-text)',
      },
    },
  },
  plugins: [],
}

