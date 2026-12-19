# Estilos

[index.css](index.css) declara el orden de las hojas. [base.css](base.css) define fuentes, variables, anchos, períodos, botones, foco de teclado y movimiento reducido. Los estilos de cada módulo se mantienen junto a sus componentes y contienen sus propias reglas para pantallas pequeñas.

La paleta de [base.css](base.css) usa `light-dark()` con `color-scheme: light dark` para seguir la preferencia del navegador. [index.html](../../index.html) aplica el tema guardado antes del primer renderizado. Para agregar colores reutilizables, definí ambos tonos en la misma variable y verificá el contraste en los dos modos.

| Módulo | Hoja |
| --- | --- |
| Navegación | [Barra, tema e idioma](../components/navigation/navigation.css) |
| Perfil | [Presentación y enlaces](../components/profile/profile.css) y [pie de contacto](../components/profile/contact.css) |
| Diagrama | [Superficies, etiquetas y detalle](../components/diagram/diagram.css) |
| Página | [Secciones y errores](../components/page/page.css) y [vista de carga](../components/page/skeleton.css) |
| Experiencia | [Línea de tiempo y área de expansión](../components/experience/experience.css) |
| Tecnologías | [Catálogo y etiquetas compartidas](../components/technologies/technologies.css) |
| Formación | [Estudios y certificados](../components/education/education.css) |

Al modificar las áreas de interacción, probá las superficies del dibujo, los botones y la fila completa de cada empleo con mouse, pantalla táctil y teclado.
