# Recursos públicos

Vite copia el contenido de esta carpeta a la raíz de la compilación. Cualquier archivo que coloques aquí puede ser descargado al publicar el sitio.

- `fs.svg` se usa como marca en la navegación y como ícono del sitio.
- `licenses.txt` reúne los avisos de licencia de las bibliotecas y tipografías distribuidas con la interfaz.

Para ofrecer un CV local, colocá la versión destinada a difusión pública en esta carpeta y usá una ruta desde la raíz en `resumeUrl`. El archivo debe existir con el mismo nombre y las mismas mayúsculas en el servidor. También se admite una URL externa. Si no se ofrece una descarga, dejá el campo en nulo.

Los PDF quedan fuera de Git. Preparalos por separado en el entorno de compilación y verificá el enlace de cada idioma después de publicar.
