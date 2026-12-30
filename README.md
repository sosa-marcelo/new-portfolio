# Marcelo Sosa

Sitio personal bilingüe con Astro, TypeScript, Tailwind CSS y React. Glosa 1.3 aporta las tipografías locales, la firma y los colores. Los componentes interactivos se hidratan en el buscador y en los ejemplos de MDX. El resto del contenido se genera como HTML estático.

## Desarrollo

Usar Node.js 24 y npm. Ejecutar `npm ci`, `npm run dev`, `npm run check` y `npm run build`. El último comando comprueba enlaces internos, anclas, recursos y metadatos del resultado en `dist/`. Para servir ese directorio, ejecutar `npm run preview`.

## Edición

- Las colecciones están en `src/content/blog/{es,en}` y `src/content/projects/{es,en}`. El nombre del archivo determina la URL. Usar la misma clave `key` para las traducciones y un campo `lang` que coincida con el directorio.
- Las entradas aceptan Markdown y MDX. Consultar `src/content.config.ts` para los campos. Un artículo publicado requiere `date` en formato ISO. Para revisar un artículo, usar `draft: true`. La marca de borrador excluye la página de producción, los feeds y el sitemap. El código fuente del repositorio es público.
- Para publicar un CV validado agregar el PDF autorizado en `public/Marcelo-Sosa-es.pdf` o `public/Marcelo-Sosa-en.pdf`. El enlace correspondiente aparece durante la compilación. Los documentos de prueba quedan fuera del proyecto.
- Las páginas de perfil están en `src/components/AboutES.astro` y `AboutEN.astro`. Las traducciones de navegación y la lógica de rutas están en `src/lib/site.ts`.

## Despliegue

Vercel usa `vercel.json` y ejecuta las validaciones antes de publicar. Se emplea la URL del despliegue en preview y la del proyecto en producción. Se puede configurar `SITE_URL` con el origen HTTPS definitivo en producción. Las vistas previas indican a los buscadores que omitan la indexación. Para validar una compilación de lanzamiento localmente, usar `RELEASE=true SITE_URL=https://example.org npm run build`.

El punto de partida React/Vite se conserva en `legacy/react-vite`. Revisar perfil, enlaces, proyectos y textos antes de fusionar la migración.
