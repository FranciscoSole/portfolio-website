# Hooks de la aplicación

- [usePortfolio.ts](usePortfolio.ts) coordina las [consultas](../api/queries.ts). Espera el catálogo de idiomas antes de pedir el perfil y reintenta la operación que falló.
- [useDocumentMetadata.ts](useDocumentMetadata.ts) actualiza el idioma del documento, el título y la descripción a partir del perfil visible.
