# Portfolio web

Interfaz bilingüe para presentar experiencia en ingeniería backend. Permite explorar un diagrama de servicios, comparar responsabilidades y resultados por empleo, consultar tecnologías y acceder a formación y credenciales. React y TypeScript renderizan los datos que entrega `portfolio-backend`.

## Primer inicio

1. Usá Node.js 24. En el backend, prepará la base y levantá la API. Comprobá que `GET /api/v1/languages` devuelva al menos un idioma con perfil.
2. Desde la raíz del frontend, ejecutá `npm install` y `npm run dev`. Abrí la dirección que imprime Vite. El servidor de desarrollo redirige `/api` al puerto 3000 de la máquina local.
3. Si usás otra API, copiá [.env.example](.env.example) a `.env.local`, configurá `VITE_API_BASE_URL` con el origen y reiniciá Vite. Las rutas también se pueden configurar. Toda variable `VITE_*` llega al navegador. Usá únicamente valores públicos.
4. Si el perfil ofrece una descarga local, colocá el PDF correspondiente en [public](public/README.md) antes de compilar.

## Guía del repositorio

| Ruta | Qué se mantiene ahí |
| --- | --- |
| [src](src/README.md) | Página, idioma, navegación y estado de las consultas. |
| [src/hooks](src/hooks/README.md) | Estado de las consultas, interacción y metadatos del documento. |
| [src/i18n](src/i18n/README.md) | Textos, selección de idioma y fechas. |
| [src/api](src/api/README.md) | Cliente HTTP y consultas de TanStack Query. |
| [src/models](src/models/README.md) | Validación de respuestas y tipos compartidos. |
| [src/components](src/components/README.md) | Componentes y estilos por sección. |
| [src/styles](src/styles/README.md) | Estilos comunes e índice de las hojas por módulo. |
| [public](public/README.md) | Recursos que Vite publica con su nombre original. |
| [tests](tests/README.md) | Casos de prueba de datos e interfaz. |

`index.html` contiene el punto de montaje y los metadatos iniciales. `package.json` define dependencias y comandos. `tsconfig.json` configura el chequeo estricto de tipos y `vite.config.ts` habilita React y el proxy local. `.gitignore` excluye los archivos locales, los PDF y la compilación.

Durante la compilación, `zodCommentFix` en `vite.config.ts` corrige en memoria dos comentarios explicativos de Zod 4.6.7 que Rollup confunde con anotaciones de optimización. Al actualizar Zod, verificá si el paquete ya incluye la corrección del PR 6729. En ese caso, quitá el complemento y ejecutá `npm run build` para confirmar que los avisos no reaparecen.

## Verificación y publicación

Ejecutá `npm test` y `npm run build`. El segundo comando valida los tipos y genera `dist/`. Para servir la interfaz desde Express, dejá vacío el origen de la API y configurá `PUBLIC_DIR` del backend con la ruta a `dist/`, o copiá su contenido al directorio público del servidor. Si los servicios se publican por separado, configurá el origen de la API antes de compilar.

`npm run preview` sirve la compilación sin el proxy de desarrollo. Para probar el flujo completo con rutas relativas usá Express. Los cambios de contenido se realizan en la base de datos. Solo hace falta volver a compilar cuando cambia el código, la configuración de Vite o un recurso incluido en la web.
