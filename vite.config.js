import { defineConfig } from 'vite';
import { resolve } from 'path';

// Configuración de Vite con varias páginas HTML (una por bloque del temario).
// Cada vez que añadamos una página nueva, la registramos aquí dentro de `input`.
export default defineConfig({
  // Silenciamos los warnings de Sass por las funciones de color deprecadas.
  // Bootstrap 5.3 todavía usa la API vieja (red(), blue(), green()...) y
  // Sass moderno se queja, pero compila correctamente. Esto se podrá quitar
  // cuando Bootstrap actualice su Sass interno.
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ['color-functions', 'global-builtin', 'import', 'mixed-decls', 'if-function', 'legacy-js-api', 'slash-div'],
      },
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        fundamentos: resolve(__dirname, '01-fundamentos/index.html'),
        layout: resolve(__dirname, '02-layout/index.html'),
        utilidades: resolve(__dirname, '03-tipografia-utilidades/index.html'),
        componentesCss: resolve(__dirname, '04-componentes-css/index.html'),
        componentesJs: resolve(__dirname, '05-componentes-js/index.html'),
        formularios: resolve(__dirname, '06-formularios/index.html'),
        theming: resolve(__dirname, '07-theming/index.html'),
        tablasImagenes: resolve(__dirname, '08-tablas-imagenes/index.html'),
        posicionamiento: resolve(__dirname, '09-posicionamiento/index.html'),
        patrones: resolve(__dirname, '10-patrones/index.html'),
        chuleta: resolve(__dirname, '11-chuleta/index.html'),
      },
    },
  },
});
