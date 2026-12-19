# Acceso a la API

- [http.ts](http.ts) construye las URL, combina la cancelación con un límite de doce segundos y entrega el JSON sin asumir su forma.
- [client.ts](client.ts) elige las rutas de idiomas y portfolio, envía el código en `lang` y valida cada respuesta.
- [queries.ts](queries.ts) asigna una clave de caché a los idiomas y otra a cada versión del portfolio. Cada resultado de portfolio mantiene juntos el idioma y el contenido validado mientras se carga otra traducción. TanStack Query entrega la señal de cancelación al cliente.

Los [modelos](../models/README.md) definen los esquemas y los tipos de TypeScript. El cliente extrae la lista de idiomas de la propiedad `items`. La lista de idiomas conserva los códigos que la interfaz sabe presentar. El perfil incluye un catálogo propio de tecnologías. Cada empleo tiene sus puntos y tecnologías. El [diagrama](../components/diagram/README.md) determina cuándo hay suficientes capas para activar las interacciones.

Para agregar un campo, actualizá la respuesta del backend, el esquema correspondiente y su [prueba de contrato](../../tests/contract.test.ts). Después consumilo en el componente. Si un campo admite valores nulos, definí cómo se muestra su ausencia.
