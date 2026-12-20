# Hooks de la aplicación

- [usePortfolio.ts](usePortfolio.ts) coordina las [consultas](../api/queries.ts). Espera el catálogo de idiomas antes de pedir el perfil y reintenta la operación que falló. Durante un cambio de idioma mantiene el contenido anterior con sus etiquetas hasta recibir la traducción. Esto conserva los detalles abiertos de los registros con el mismo identificador.
- [useDocumentMetadata.ts](useDocumentMetadata.ts) actualiza el idioma del documento, el título y la descripción a partir del perfil visible.
- [useDismiss.ts](useDismiss.ts) cierra el menú o el detalle del diagrama al pulsar Escape, mover el foco fuera del contenedor o tocar fuera de él. Con un botón de apertura, Escape le devuelve el foco.
- [useTheme.ts](useTheme.ts) sincroniza la elección con `color-scheme`, el ícono de pestaña y el almacenamiento local. En Sistema elimina la preferencia guardada y escucha los cambios de tema del navegador para actualizar el ícono. El tema sigue funcionando durante la sesión si se bloquea el almacenamiento.
