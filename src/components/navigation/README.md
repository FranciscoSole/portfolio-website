# Navegación

- [Navigation.tsx](Navigation.tsx) dibuja la barra, el enlace de contacto y el menú móvil. Recibe enlaces y el selector listo para mostrar.
- [LanguageSelector.tsx](LanguageSelector.tsx) ofrece los idiomas publicados cuando hay más de uno.
- [useActiveSection.ts](useActiveSection.ts) sigue los identificadores de los enlaces visibles y señala el contacto al llegar al pie. Actualiza las referencias cuando cambian las secciones.

El menú y el diagrama comparten el [cierre por teclado, foco y puntero](../../hooks/useDismiss.ts).

[navigation.css](navigation.css) contiene los estilos del módulo y sus ajustes para pantallas pequeñas.
