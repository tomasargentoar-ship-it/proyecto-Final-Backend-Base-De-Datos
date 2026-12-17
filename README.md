# Games Lab — Backend API

API REST desarrollada con Node.js, TypeScript, Express y MongoDB para la gestión de usuarios y catálogo de juegos.

## Estructura del proyecto (`src/`)
- `listen.ts`: Inicialización y levantamiento del servidor HTTP.
- `connect.ts`: Conexión a la base de datos MongoDB.
- `userModel.ts` y `userControllers.ts`: Modelo y controladores para registro, autenticación y gestión de usuarios.
- `authMiddleware.ts`: Middleware de autenticación/verificación (por ejemplo, validación de token JWT) para proteger rutas.
- `gameModel.ts`, `gameRouter.ts` y `gameControllers.ts`: Esquema de juegos, definición de rutas y operaciones CRUD (crear, obtener, actualizar y eliminar).
- `response.ts`: Estandarización de respuestas de la API.

## Variables de entorno
Creá un archivo `.env` a partir de `.env.example` y completá los valores correspondientes (sin subir credenciales reales al repositorio).

Ejemplo en `.env.example`:
- Puerto del servidor
- Cadena de conexión a MongoDB
- Clave secreta para autenticación (JWT)

## Instalación y ejecución en local
1. Instalá las dependencias:
   npm install
2. Configurá las variables de entorno en `.env` tomando como base `.env.example`.
3. Iniciá el servidor en modo desarrollo o compilá TypeScript y ejecutá la API según los scripts definidos en `package.json`.
