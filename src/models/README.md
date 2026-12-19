# Modelos del frontend

Los esquemas de Zod validan los datos recibidos y definen los tipos con `z.output`. El cliente de [API](../api/README.md) ejecuta la validación. Los componentes importan solo los tipos que necesitan.

- [fields.ts](fields.ts) contiene las reglas compartidas para texto, enlaces, fechas y períodos.
- [languages.ts](languages.ts) conserva los idiomas publicados que la interfaz puede mostrar. Rechaza una lista sin opciones compatibles.
- [profile.ts](profile.ts) define el perfil, los enlaces de descarga y las capas del diagrama. Los campos de contacto vacíos se tratan como ausentes. Los valores con contenido se validan como correo o URL.
- [experience.ts](experience.ts) describe empleos, puntos y categorías.
- [technologies.ts](technologies.ts) define la tecnología usada por los empleos y por el catálogo.
- [education.ts](education.ts) valida estudios, avance y credenciales.
- [portfolio.ts](portfolio.ts) reúne las secciones de una respuesta localizada.
