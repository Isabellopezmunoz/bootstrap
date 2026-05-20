// Importamos los estilos (Vite los procesará con Sass).
import '../scss/main.scss';

// Importamos el JS completo de Bootstrap. Incluye Popper (para tooltips,
// dropdowns, popovers...) y todos los componentes (Modal, Collapse, etc.).
//
// Alternativa más optimizada (la veremos en el bloque 7):
//   import { Modal, Collapse } from 'bootstrap';
// para importar solo los componentes que usemos.
import * as bootstrap from 'bootstrap';

// Lo dejamos disponible en window por comodidad mientras hacemos prácticas.
// En un proyecto real esto NO se hace — se importa donde se necesita.
window.bootstrap = bootstrap;

// Tooltips y Popovers son los únicos componentes que Bootstrap NO inicia
// automáticamente — hay que activarlos a mano. Lo hacemos una sola vez aquí.
document.addEventListener('DOMContentLoaded', () => {
  const tooltipElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipElements.forEach((element) => new bootstrap.Tooltip(element));

  const popoverElements = document.querySelectorAll('[data-bs-toggle="popover"]');
  popoverElements.forEach((element) => new bootstrap.Popover(element));
});
