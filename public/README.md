# Recursos públicos

Vite copia el contenido de esta carpeta a la raíz de la compilación. Cualquier archivo que coloques aquí puede ser descargado al publicar el sitio.

- `fs-light.svg` y `fs-dark.svg` son los íconos de la pestaña. Cada uno tiene fondo propio para conservar el contraste cuando el tema del navegador difiere del sitio. La barra usa [BrandMark](../src/components/navigation/BrandMark.tsx).
- `licenses.txt` reúne los avisos de licencia de las bibliotecas y tipografías distribuidas con la interfaz.

Para ofrecer un CV local, colocá la versión destinada a difusión pública en esta carpeta y usá una ruta desde la raíz en `resumeUrl`. El archivo debe existir con el mismo nombre y las mismas mayúsculas en el servidor. También se admite una URL externa. Si no se ofrece una descarga, dejá el campo en nulo.

Los PDF quedan fuera de Git. Preparalos por separado en el entorno de compilación y verificá el enlace de cada idioma después de publicar.
