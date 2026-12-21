# Formación

[StudiesTimeline.tsx](StudiesTimeline.tsx) muestra los períodos y el avance de los estudios en curso.

[CertificatesGrid.tsx](CertificatesGrid.tsx) muestra las primeras tres certificaciones según el orden de la API. Si quedan más, el botón al pie indica cuántas faltan. Al abrir, el foco pasa a la primera fila nueva. Al cerrar, el botón vuelve debajo de la tercera fila y conserva su posición en la pantalla.

Cada lista se puede mostrar por separado. Si ambas están vacías, la [página](../page/README.md) omite la sección completa.

[education.css](education.css) define el foco y el indicador de expansión. En móvil separa el avance de la fecha prevista y extiende el enlace de la credencial a su fila.
