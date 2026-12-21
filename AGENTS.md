# AGENTS.md

Este directorio contiene el proyecto wiki Cyberpunk Critical Red (Astro + Starlight). El sitio es “Cyberpunk Critical Red”, una wiki del mod de Cyberpunk 2020 con reglas, personajes, equipo, roles, ciberredes y netrunning.

## Comandos (ejecutar en `C:\wiki-critical`)

- `npm install`
- `npm run dev` / `npm start` (alias de `astro dev`)
- `npm run build`
- `npm run preview`
- `npm run astro -- --help`
- Dev server en background: `astro dev --background`; gestionar con `astro dev stop`, `astro dev status`, `astro dev logs`.

## Config (`astro.config.mjs`)

- `site`: por defecto `https://landmate-rgb.github.io`; se sobreescribe con la variable de entorno `SITE_URL`.
- `base`: `process.env.BASE_PATH || '/'`; el workflow de Pages inyecta el `base_path` de `configure-pages`.
- `trailingSlash: 'always'`.
- Starlight con `customCss: ['./src/styles/custom.css']`, `defaultLocale: 'root'`, locale `root` con `label: 'Español'` y `lang: 'es'`.
- Barra lateral autogenerada por directorio de `src/content/docs`: `Inicio`, `Reglas`, `Personajes`, `Equipo`, `Roles`, `Cibernetica`, `Descartes`, `Netrunning`.
- Título y descripción: “Cyberpunk Critical Red” / “Compendio de reglas del mod Cyberpunk Critical Red.”

## Contenido

- Colección `docs` en `src/content.config.ts` con `docsLoader()` y `docsSchema()`.
- Archivos `.md` en `src/content/docs/<directorio>/`; el loader ignora archivos que empiezan con `_`, por eso se renombraron (p. ej. `Descartes\_Resolución de acciones.md` → `Resolución de acciones.md`).
- Las rutas de imágenes en los `.md` apuntan a `../resources/...` desde las páginas; los recursos están en `src/content/docs/resources/`, en formato WebP (`.webp`). El build re-optimiza las imágenes en `dist/_astro`.

## Estilos (`src/styles/custom.css`)

- Fuente: Share Tech Mono (importada desde Google Fonts) para títulos y etiquetas.
- Fondos oscuros (`body` con `#050510`).
- Acento neón cyan (`#00ffff`) y magenta (`#ff00ff`) en bordes de tarjetas, con borde sutil luminoso en `.card` / `.sl-card`.

## Portada

- `src/content/docs/index.mdx` usa `template: splash` con hero (acciones “Ver el compendio” y “Reglas básicas”) y tarjetas `LinkCard`/`CardGrid` para las secciones (Inicio, Reglas, Personajes, Equipo, Roles, Cibernetica, Descartes, Netrunning). Todos los enlaces de la portada fueron verificados contra las rutas generadas.

## CI (`.github/workflows/deploy.yml`)

- Node 22, `npm ci`, build con `SITE_URL` y `BASE_PATH` tomados de `actions/configure-pages` (`steps.pages.outputs.origin` y `.base_path`).
- Sube `./dist` con `actions/upload-pages-artifact` y despliega con `actions/deploy-pages`.
- Build estático de Astro; ver `dist/` tras el build.
