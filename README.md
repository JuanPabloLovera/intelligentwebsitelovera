# Juan Pablo CV Web de Élite

Proyecto Next.js listo para desplegar en Vercel.

## Requisitos
- Node.js 20.9 o superior
- npm

## Desarrollo local
```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Estructura
- `app/page.tsx`: página principal del CV web
- `app/layout.tsx`: layout y metadata
- `app/globals.css`: estilos globales y Tailwind
- `postcss.config.mjs`: configuración de Tailwind con PostCSS

## Despliegue en Vercel
### Opción 1: GitHub + Vercel
1. Sube este proyecto a un repositorio en GitHub.
2. En Vercel, elige **Add New → Project**.
3. Importa el repositorio.
4. Vercel detectará Next.js automáticamente.
5. Haz clic en **Deploy**.

### Opción 2: Vercel CLI
```bash
npm i -g vercel
vercel
```

## Personalización rápida
- Cambia textos y stack en `app/page.tsx`.
- Ajusta colores en `app/page.tsx` y `app/globals.css`.
- Cambia el título SEO en `app/layout.tsx`.
