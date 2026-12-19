# Acceso a la API

`client.ts` construye las URL con el origen configurado o el de la página. `getLanguages` consulta los idiomas activos y `getPortfolio` agrega el código elegido como parámetro `lang`. Ambas funciones aceptan una señal de cancelación, limitan cada solicitud a doce segundos y propagan los errores HTTP.

`contract.ts` valida el JSON con Zod y deriva los tipos de TypeScript. La lista de idiomas conserva los códigos que la interfaz sabe presentar. El perfil incluye un catálogo propio de tecnologías. Cada empleo tiene sus puntos y tecnologías. El dibujo queda estático si faltan datos de alguna de las tres capas.

Para agregar un campo, actualizá la respuesta del backend, el esquema correspondiente y su [prueba de contrato](../../tests/contract.test.ts). Después consumilo en el componente. Si un campo admite valores nulos, definí cómo se muestra su ausencia.
