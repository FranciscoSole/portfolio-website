# Secciones de la página

[Chapters.tsx](Chapters.tsx) decide qué secciones tienen contenido. De esa misma lista salen los enlaces del menú y la numeración consecutiva de la página. La navegación recibe identificadores y títulos.

[PageStatus.tsx](PageStatus.tsx) muestra la carga o el aviso de error y ejecuta la función de reintento recibida. Los datos en caché pueden seguir visibles durante un error de actualización.

[PortfolioSkeleton.tsx](PortfolioSkeleton.tsx) reserva espacio para la presentación, el diagrama estático y la primera sección durante la carga inicial. [skeleton.css](skeleton.css) usa la paleta común y respeta la preferencia de movimiento reducido. El aviso de carga se mantiene disponible para lectores de pantalla.

[page.css](page.css) contiene los estilos del módulo y sus ajustes para pantallas pequeñas.
