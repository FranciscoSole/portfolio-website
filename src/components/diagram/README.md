# Diagrama interactivo

[ServerDiagram.tsx](ServerDiagram.tsx) mantiene la selección y el foco. Cada nivel y su etiqueta usan los mismos eventos. El botón de la etiqueta es el único control de teclado de ese nivel. Si el número de capas difiere del dibujo, se presenta una ilustración estática.

[ServerLayer.tsx](ServerLayer.tsx) dibuja un nivel y su área sensible fija. La capa seleccionada se pinta de azul. Al cerrar, el azul vuelve a la capa superior. En pantallas angostas el texto aparece debajo del dibujo y se desplaza lo necesario para entrar en la pantalla. [ServerArtwork.tsx](ServerArtwork.tsx) contiene las definiciones SVG, el circuito, las superficies y las guías de las etiquetas. Si cambia la geometría, revisá también las posiciones de los controles y del detalle en los [estilos](../../styles/README.md).

[diagram.css](diagram.css) contiene los estilos del módulo y sus ajustes para pantallas pequeñas.
