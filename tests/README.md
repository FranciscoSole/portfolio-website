# Pruebas del frontend

Ejecutá `npm test` desde la raíz. Vitest ejecuta los casos sin depender de una API en funcionamiento.

- `contract.test.ts` prueba la validación de idiomas, perfil, fechas, enlaces, tecnologías y destacados. Simula las respuestas HTTP para comprobar el idioma solicitado, la cancelación y los errores.
- `language.test.ts` verifica la selección de idioma, la separación de caché, las fechas y el almacenamiento bloqueado.
- `profile.test.tsx` comprueba las vías de contacto opcionales y el reloj sin zona horaria válida.
- `diagram.test.tsx` comprueba el dibujo estático y la asociación entre botones y detalle.
- `page.test.tsx` compara las secciones visibles con la navegación y su numeración.
- `jobs.test.tsx` renderiza la experiencia con datos ficticios. Verifica qué aparece en el resumen, el orden de las categorías, la ausencia de duplicados y cuándo corresponde ofrecer el detalle.

Para ejecutar solo los casos de experiencia usá `npm test -- tests/jobs.test.tsx`. El renderizado estático no ejercita eventos del navegador. Verificá también que tocar una fecha, un texto o el control de la fila cambie su estado y que Enter y Espacio funcionen con foco en el botón.
