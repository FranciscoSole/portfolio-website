# Componentes

Los componentes reciben datos validados y textos de interfaz. Las consultas se resuelven en [usePortfolio.ts](../hooks/usePortfolio.ts).

| Archivo | Responsabilidad |
| --- | --- |
| `Navigation.tsx` | Marca la sección visible y maneja el menú móvil, su foco y el cierre con Escape. |
| `LanguageSelector.tsx` | Ofrece los idiomas activos cuando hay más de uno disponible. |
| [profile](profile/README.md) | Presenta el perfil, la hora local, los enlaces, la descarga y el contacto. |
| `ServerArtwork.tsx` | Define las piezas SVG reutilizables, los circuitos y las superficies del servidor. |
| `ServerDiagram.tsx` | Sincroniza cada superficie con su botón, abre el detalle y permite cerrarlo con Escape. |
| `ExpandableJobTimeline.tsx` | Muestra los puntos destacados y permite consultar el detalle completo de un empleo. |
| `TechnologyMatrix.tsx` | Agrupa tecnologías por categoría y reutiliza la lista de etiquetas en cada empleo. |
| `StudiesTimeline.tsx` | Muestra estudios, períodos y avance cuando corresponde. |
| `CertificatesGrid.tsx` | Presenta certificados, enlaces a credenciales y un control para consultar la lista completa. |

El resumen de experiencia conserva el orden de la API y filtra por `featured`. Al expandir se reemplaza por la lista completa agrupada por `categoryId`. El título del grupo sale de `type` y su posición de `categoryOrder`. La fila completa activa el botón de expansión. Al agregar otro control interactivo, revisá que las áreas de clic sigan siendo independientes.
