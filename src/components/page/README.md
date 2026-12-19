# Secciones de la página

[Chapters.tsx](Chapters.tsx) decide qué secciones tienen contenido. De esa misma lista salen los enlaces del menú y la numeración consecutiva de la página. La navegación recibe identificadores y títulos.

[PageStatus.tsx](PageStatus.tsx) muestra la carga o el aviso de error y ejecuta la función de reintento recibida. Los datos en caché pueden seguir visibles durante un error de actualización.

[page.css](page.css) contiene los estilos del módulo y sus ajustes para pantallas pequeñas.
