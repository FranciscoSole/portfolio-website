# Experiencia

- [JobTimeline.tsx](JobTimeline.tsx) muestra los empleos y mantiene el estado de expansión de cada fila. El botón cubre la fila completa y mantiene el foco de teclado.
- [highlights.ts](highlights.ts) decide qué puntos se ven en el resumen y cuándo hay contenido adicional. Agrupa el detalle por identificador de categoría.
- [JobDetails.tsx](JobDetails.tsx) presenta las listas y reutiliza las [etiquetas de tecnologías](../technologies/README.md).

El resumen de experiencia conserva el orden de la API y filtra por `featured`. Al expandir se reemplaza por la lista completa agrupada por `categoryId`. El título del grupo sale de `type` y su posición de `categoryOrder`.

[experience.css](experience.css) organiza las filas como una línea de tiempo en escritorio. En móvil prioriza cargo y empresa, agrupa fecha y ubicación y deja el control después del texto. Al cerrar una fila larga vuelve a mostrar su encabezado si había quedado fuera de pantalla.
