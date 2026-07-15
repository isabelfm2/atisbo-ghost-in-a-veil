/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#F1EDE5',
        paper: '#FDFDFD',
        ink: '#111010',
        fog: '#9BA3A0',
        bordo: '#5C1A2E',
        rosa: '#D9A3B0',
      },
      fontFamily: {
        // Titulares chicos / subtítulos en el resto del sitio (NO el wordmark de colección)
        display: ['"Bodoni Moda"', 'serif'],
        // Nav y textos de interfaz
        sans: ['Inter', 'sans-serif'],
        // Captions, índices, precios, microcopy
        mono: ['"IBM Plex Mono"', 'monospace'],
        // Wordmark de colección en el Hero, exclusivamente.
        // Para probar la alternativa: mover '"Herr Von Muellerhoff"' primero.
        script: ['"Pinyon Script"', '"Herr Von Muellerhoff"', 'cursive'],
        scriptAlt: ['"Herr Von Muellerhoff"', '"Pinyon Script"', 'cursive'],
      },
    },
  },
  plugins: [],
}
