# Idiomas de la interfaz

- [languages.ts](languages.ts) relaciona los códigos de la API con la región para formatear fechas y el idioma de HTML. Define el idioma inicial.
- [messages.ts](messages.ts) contiene los textos de la interfaz. El contenido del perfil se obtiene de la API.
- [preference.ts](preference.ts) conserva la preferencia local y selecciona un idioma publicado. Si el navegador bloquea el almacenamiento, la selección se mantiene en memoria.
- [dates.ts](dates.ts) presenta fechas de calendario en UTC para evitar cambios de mes por huso horario. Un período abierto usa la etiqueta de actualidad del idioma elegido.

Para incorporar un idioma, completá su configuración y sus textos. El selector solo lo ofrece si la API lo publica.
