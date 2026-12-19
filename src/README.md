# Aplicación

`main.tsx` monta React e inicializa TanStack Query. Cada respuesta se considera reciente durante un minuto. Una solicitud fallida se reintenta una vez.

Los [hooks](hooks/README.md) coordinan el perfil y los metadatos del documento. La [capa de datos](api/README.md) valida las respuestas y mantiene la caché separada por idioma.

`App.tsx` conecta los datos con la navegación, el perfil, las [secciones de la página](components/page/README.md) y el contacto.

| Archivo | Cuándo modificarlo |
| --- | --- |
| [i18n](i18n/README.md) | Para traducir la interfaz, incorporar un idioma o ajustar los períodos de empleo y estudio. |
| `groupBy.ts` | Para cambiar cómo se agrupan elementos conservando el orden de entrada. Lo usan experiencia y tecnologías. |
| `styles.css` | Para ajustar fuentes, colores, estructura general, navegación y accesibilidad. |
| `vite-env.d.ts` | Para declaraciones de tipos de Vite. Los valores de configuración se guardan fuera del código. |

Las respuestas atraviesan [api](api/README.md) antes de llegar a los [componentes](components/README.md). Para cambios visuales de una sección consultá [styles](styles/README.md).
