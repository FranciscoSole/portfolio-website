# Aplicación

`main.tsx` monta React e inicializa TanStack Query. Cada respuesta se considera reciente durante un minuto. Una solicitud fallida se reintenta una vez.

`usePortfolio.ts` consulta los idiomas activos y después solicita el perfil del idioma seleccionado. La elección se guarda en el navegador cuando está disponible. Las respuestas se guardan en caché por idioma. El mismo hook actualiza el idioma, el título y la descripción del documento.

`App.tsx` arma la navegación y las secciones según los datos disponibles. También presenta los estados de carga y error con la opción de reintentar.

| Archivo | Cuándo modificarlo |
| --- | --- |
| [i18n](i18n/README.md) | Para traducir la interfaz, incorporar un idioma o ajustar los períodos de empleo y estudio. |
| `groupBy.ts` | Para cambiar cómo se agrupan elementos conservando el orden de entrada. Lo usan experiencia y tecnologías. |
| `styles.css` | Para ajustar fuentes, colores, estructura general, navegación y accesibilidad. |
| `vite-env.d.ts` | Para declaraciones de tipos de Vite. Los valores de configuración se guardan fuera del código. |

Las respuestas atraviesan [api](api/README.md) antes de llegar a los [componentes](components/README.md). Para cambios visuales de una sección consultá [styles](styles/README.md).
