# Pruebas del frontend

Ejecutá `npm test` desde la raíz. Vitest ejecuta los casos sin depender de una API en funcionamiento.

- `contract.test.ts` prueba la validación de idiomas, perfil, fechas, enlaces, tecnologías y destacados. Simula las respuestas HTTP para comprobar el idioma solicitado, la cancelación y los errores.
- `language.test.ts` verifica la selección de idioma, la separación de caché, las fechas y el almacenamiento bloqueado.
- `profile.test.tsx` comprueba las vías de contacto opcionales, su distribución entre presentación y pie, el reloj y los cambios de antigüedad al llegar la fecha de aniversario en la zona horaria del perfil.
- `diagram.test.tsx` comprueba el dibujo estático, el nivel resaltado y la asociación entre botones y detalle.
- `preferences.test.tsx` verifica las etiquetas accesibles, el tema inicial y el ícono de la pestaña en los modos manuales y de sistema.
- `education.test.tsx` cubre el avance de los estudios, el límite de certificaciones visibles y el contador de las que quedan en ambos idiomas.
- `page.test.tsx` compara las secciones visibles con la navegación y su numeración. Verifica el estado de carga accesible y el reintento ante errores.
- `jobs.test.tsx` renderiza la experiencia con datos ficticios. Verifica qué aparece en el resumen, el orden de las categorías, la ausencia de duplicados y cuándo corresponde ofrecer el detalle.

Para ejecutar solo los casos de experiencia usá `npm test -- tests/jobs.test.tsx`. El renderizado estático no ejercita eventos del navegador. Verificá también que tocar una fecha, un texto o el control de la fila cambie su estado y que Enter y Espacio funcionen con foco en el botón.

En certificaciones, abrí la lista con el botón cerca del borde inferior. La primera fila nueva debe quedar visible y recibir el foco. Con Tab recorré los enlaces hasta el botón al final. Cerrá con Espacio y comprobá que el botón siga visible bajo la tercera fila. Repetí con la pantalla táctil.

En el navegador, probá cambiar de idioma con un puesto y las certificaciones abiertos, incluso con red lenta. Comprobá que mantengan su estado y el lugar de lectura. Alterná el tema del sistema y los modos manuales, recargá la página y verificá que Escape devuelva el foco sin desplazar el contenido.
