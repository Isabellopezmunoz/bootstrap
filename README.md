# Refresco de Bootstrap 5

Proyecto personal para repasar Bootstrap 5 (versión 5.3) y poder decir con seguridad que lo domino en el nuevo curro.

## Objetivo

Refrescar todo lo necesario de Bootstrap 5 desde cero, con ejemplos prácticos en HTML que se puedan abrir directamente en el navegador, cubriendo desde los fundamentos hasta temas avanzados como customización con Sass, theming y accesibilidad.

## Decisiones del proyecto

- **Versión:** Bootstrap 5.3 (la actual, sin jQuery, con CSS variables y soporte de dark mode nativo).
- **Setup:** proyecto real con `npm` + **Vite** (bundler / dev server) + **Sass** para customizar variables de Bootstrap. Es lo que vamos a encontrar en cualquier empresa moderna.
- **Profundidad:** refresco completo + temas avanzados.
- **Idioma de los ejemplos:** comentarios y textos en castellano.

## Stack

- **Bootstrap 5.3** instalado vía npm.
- **Bootstrap Icons** (paquete oficial de iconos).
- **@popperjs/core** (dependencia de Bootstrap para tooltips, dropdowns, popovers).
- **Sass** para compilar nuestro `.scss` personalizado.
- **Vite** como dev server con recarga en caliente y bundler de producción.

## Cómo arrancar

```bash
npm install      # solo la primera vez
npm run dev      # arranca el dev server (normalmente en http://localhost:5173)
npm run build    # genera el bundle de producción en /dist
npm run preview  # sirve el bundle de producción para revisarlo
```

## Estructura del proyecto

```
bootstrap/
├── README.md
├── package.json
├── vite.config.js          # configura las páginas HTML que entran al build
├── index.html              # página de inicio con índice de bloques
├── src/
│   ├── scss/
│   │   └── main.scss       # entry de Sass: aquí sobrescribimos variables
│   └── js/
│       └── main.js         # entry de JS: importa estilos + JS de Bootstrap
├── 01-fundamentos/
│   └── index.html
├── 02-layout/
├── ...
└── 08-proyecto-final/
```

Cada bloque del temario es una carpeta con su propio `index.html`. Todos comparten el mismo `src/scss/main.scss` y `src/js/main.js`, así que los estilos personalizados que definamos se aplican a todo el proyecto.

## Temario

### 1. Fundamentos
- Qué es Bootstrap y por qué se usa.
- Cómo enganchar Bootstrap desde CDN (CSS + JS bundle con Popper).
- Estructura base de un HTML con Bootstrap (`container`, viewport meta, etc.).
- Mobile-first: qué significa y cómo afecta a todo lo demás.
- Breakpoints (`sm`, `md`, `lg`, `xl`, `xxl`) y la lógica `>=` de cada uno.

### 2. Layout
- Sistema de rejilla (grid de 12 columnas con flexbox).
- `container` vs `container-fluid` vs `container-{breakpoint}`.
- `row`, `col`, `col-{n}`, `col-{breakpoint}-{n}`.
- Auto-layout, columnas que se ajustan solas, offsets, order.
- Gutters (`g-*`, `gx-*`, `gy-*`).
- Flexbox utilities (`d-flex`, `justify-content-*`, `align-items-*`, `gap-*`).
- Grid CSS nativo de Bootstrap 5 (alternativa al grid clásico).

### 3. Contenido
- Tipografía (`h1`-`h6`, `display-*`, `lead`, `text-*`).
- Imágenes responsive (`img-fluid`, `figure`).
- Tablas (`table`, `table-striped`, `table-hover`, `table-responsive`).
- Listas, blockquotes, código.

### 4. Formularios
- Inputs, labels, ayudas.
- `form-control`, `form-select`, `form-check`, `form-switch`, `form-range`.
- Floating labels.
- Input groups (prefijos, sufijos, botones pegados).
- Validación nativa de Bootstrap (`was-validated`, `is-valid`, `is-invalid`).
- Layouts de formulario con grid.
- Disabled, readonly, sizing.

### 5. Componentes
- **Navegación:** navbar (con collapse responsive), nav, navs y tabs, breadcrumb, pagination.
- **Acciones:** botones, grupos de botones, dropdowns, button toggle.
- **Feedback:** alerts, badges, progress, spinners, toasts.
- **Contenedores:** cards, accordion, list group, modal, offcanvas, collapse.
- **Otros:** carousel, tooltips, popovers, scrollspy.

### 6. Utilidades
- Spacing (`m-*`, `p-*` con direcciones y breakpoints).
- Colors (`text-*`, `bg-*`, theme colors).
- Borders, shadows, rounded.
- Display utilities (`d-none`, `d-md-block`...).
- Position (`position-*`, `top-0`, `start-50`, `translate-middle`).
- Sizing (`w-*`, `h-*`, `mw-100`, `vh-100`...).
- Text utilities (alineación, wrapping, transform, decoration).

### 7. Avanzado
- **CSS Variables de Bootstrap 5.3:** cómo sobrescribirlas sin Sass.
- **Dark mode:** `data-bs-theme="dark"` y temas custom.
- **Customización rápida con CSS:** sobrescribir variables `--bs-*` en `:root`.
- **JS de Bootstrap:** cómo inicializar componentes por código (`new bootstrap.Modal(...)`), eventos (`shown.bs.modal`...).
- **Accesibilidad:** ARIA labels en componentes, focus management en modales, contraste.
- **Optimización:** qué incluir y qué no, alternativas a cargar todo el bundle.
- **Iconos:** Bootstrap Icons (CDN aparte).

### 8. Proyecto final
Mini landing page con:
- Navbar responsive con dropdown.
- Hero con grid y botones.
- Sección de features con cards.
- Formulario de contacto con validación.
- Footer con columnas.
- Dark mode toggle funcional.

Es el "lo domino" hecho realidad: si soy capaz de montar esto sin mirar la doc cada dos segundos, está dominado.

## Cómo trabajar con esto

1. `npm run dev` y abrir la URL que indique Vite (suele ser http://localhost:5173).
2. Desde la página de inicio se navega a cada bloque, o se entra directo en `/01-fundamentos/`.
3. Vamos por bloques. Al final de cada bloque, hago un pequeño reto sin mirar el ejemplo.
4. Si algo no queda claro, lo marcamos y volvemos.

## Recursos

- Doc oficial: https://getbootstrap.com/docs/5.3/
- Bootstrap Icons: https://icons.getbootstrap.com/
- Ejemplos oficiales: https://getbootstrap.com/docs/5.3/examples/
