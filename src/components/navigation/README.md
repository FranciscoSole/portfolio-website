# Navegación

- [Navigation.tsx](Navigation.tsx) dibuja la barra, el enlace de contacto y el menú móvil. Recibe los enlaces y el selector de idioma. Al abrir una preferencia se cierra la navegación móvil.
- [BrandMark.tsx](BrandMark.tsx) dibuja la marca de la barra con los colores de texto y acento del tema activo. El enlace de inicio aporta el nombre accesible.
- [LanguageSelector.tsx](LanguageSelector.tsx) ofrece los idiomas publicados cuando hay más de uno.
- [ThemeSelector.tsx](ThemeSelector.tsx) permite elegir Sistema, Claro u Oscuro y usa [useTheme](../../hooks/useTheme.ts) para aplicar la preferencia.
- [PreferenceMenu.tsx](PreferenceMenu.tsx) comparte el botón, el indicador de selección y la navegación con flechas, Inicio, Fin y Escape. Al cerrar devuelve el foco sin desplazar la barra.
- [useActiveSection.ts](useActiveSection.ts) sigue los identificadores de los enlaces visibles y señala el contacto al llegar al pie. Actualiza las referencias cuando cambian las secciones.

El menú y el diagrama comparten el [cierre por teclado, foco y puntero](../../hooks/useDismiss.ts).

[navigation.css](navigation.css) contiene los estilos del módulo y sus ajustes para pantallas pequeñas.
