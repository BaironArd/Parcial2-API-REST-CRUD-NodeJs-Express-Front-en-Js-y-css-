# API REST CRUD de Productos con Autenticación JWT

Esta es una API REST desarrollada en Node.js y Express para gestionar un catálogo de productos. Incluye autenticación JWT, validaciones, filtros, paginación y documentación Swagger.

## 🚀 Características

- **Autenticación JWT**: Login con usuarios precargados, tokens con expiración de 1 hora.
- **CRUD de Productos**: Crear, leer, actualizar y eliminar productos.
- **Validaciones**: Campos obligatorios, tipos de datos y reglas de negocio.
- **Filtros y Paginación**: Búsqueda por nombre, estado, subcategoría; paginación configurable.
- **Seguridad**: CORS, Helmet, rate limiting, hasheo de contraseñas.
- **Documentación**: Swagger UI en `/api-docs`.
- **Tests**: Pruebas unitarias e integración con Jest.

## 🛠 Tecnologías

- **Node.js** - Entorno de ejecución
- **Express.js** - Framework web
- **jsonwebtoken** - Manejo de JWT
- **bcryptjs** - Hasheo de contraseñas
- **swagger-jsdoc/swagger-ui-express** - Documentación API
- **cors, helmet, express-rate-limit** - Middlewares de seguridad
- **jest/supertest** - Testing

## 📋 Requisitos Previos

- Node.js (versión 16 o superior)
- npm

## 🚀 Instalación

1. Clona el repositorio y navega al directorio backend:
   ```bash
   git clone https://github.com/tu-usuario/proyecto-crud-api-frontend.git
   cd proyecto-crud-api-frontend/backend
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Crea un archivo `.env` en la raíz del backend con las siguientes variables:
   ```env
   PORT=3000
   JWT_SECRET=tu_clave_secreta_segura_aqui
   JWT_EXPIRES_IN=1h
   ```

## ▶️ Ejecución

### Modo Producción
```bash
npm start
```

### Modo Desarrollo (con nodemon)
```bash
npm run dev
```

El servidor se iniciará en `http://localhost:3000`

### Ejecutar Tests
```bash
npm test
```

## 📖 Uso

### Endpoints Principales

Todos los endpoints de productos requieren autenticación JWT (excepto `/api/auth`).

#### Autenticación
- **POST /api/auth**
  - Login de usuario
  - Body: `{ "usuario": "admin", "password": "admin123" }`
  - Respuesta: `{ "access_token": "...", "token_type": "Bearer", "expires_in": 3600 }`

#### Productos
- **GET /api/productos**
  - Lista productos con filtros y paginación
  - Query params: `page`, `limit`, `nombre`, `estado`, `subcategoria`
  - Headers: `Authorization: Bearer <token>`

- **GET /api/productos/:id**
  - Obtener producto específico
  - Headers: `Authorization: Bearer <token>`

- **POST /api/productos**
  - Crear nuevo producto
  - Body: `{ "nombre": "...", "descripcion": "...", "subcategoria": "...", "precio": 100, "precioxcantidad": 10, "estado": "activo" }`
  - Headers: `Authorization: Bearer <token>`

- **PUT /api/productos/:id**
  - Actualizar producto existente
  - Body: mismos campos que POST
  - Headers: `Authorization: Bearer <token>`

- **DELETE /api/productos/:id**
  - Eliminar producto
  - Headers: `Authorization: Bearer <token>`

### Usuarios Precargados

| Usuario    | Contraseña | Estado  |
|------------|------------|---------|
| admin      | admin123   | activo  |
| estudiante | est2025    | activo  |
| inactivo   | noactivo1  | inactivo|

### Documentación API

Accede a `http://localhost:3000/api-docs` para ver la documentación completa con Swagger UI.

## 📁 Estructura del Proyecto

```
backend/
├── src/
│   ├── app.js              # Configuración principal de Express
│   ├── server.js           # Punto de entrada del servidor
│   ├── config/
│   │   ├── env.js          # Variables de entorno
│   │   ├── db.js           # Configuración de base de datos (placeholder)
│   │   └── jwt.js          # Configuración JWT
│   ├── constants/
│   │   └── roles.js        # Constantes de roles
│   ├── controllers/
│   │   ├── auth/
│   │   │   └── auth.controller.js    # Controlador de autenticación
│   │   └── products/
│   │       └── products.controller.js # Controlador de productos
│   ├── services/
│   │   ├── auth.service.js     # Servicio de autenticación
│   │   └── product.service.js  # Servicio de productos
│   ├── repositories/
│   │   ├── product.repository.js # Repositorio de productos
│   │   └── user.repository.js    # Repositorio de usuarios
│   ├── routes/
│   │   ├── auth.routes.js       # Rutas de autenticación
│   │   ├── products.routes.js   # Rutas de productos
│   │   └── index.js             # Combinación de rutas
│   ├── middlewares/
│   │   ├── auth.middleware.js     # Middleware de autenticación
│   │   ├── role.middleware.js     # Middleware de roles
│   │   ├── error.middleware.js    # Middleware de errores
│   │   └── notFound.middleware.js # Middleware 404
│   ├── utils/
│   │   ├── generateToken.js  # Utilidad para generar tokens
│   │   ├── helpers.js        # Funciones helper
│   │   └── logger.js         # Utilidad de logging
│   ├── validators/
│   │   ├── auth.validator.js     # Validador de autenticación
│   │   └── product.validator.js  # Validador de productos
│   ├── data/
│   │   ├── products.data.js  # Datos de productos (en memoria)
│   │   └── users.data.js     # Datos de usuarios (en memoria)
│   ├── docs/
│   │   └── swagger.js        # Configuración Swagger
│   └── tests/
│       ├── auth.test.js      # Tests de autenticación
│       └── products.test.js  # Tests de productos
├── package.json
├── .env.example              # Ejemplo de variables de entorno
└── README.md
```

## 🔧 Scripts Disponibles

```json
{
  "start": "node src/server.js",
  "dev": "nodemon src/server.js",
  "test": "jest"
}
```

## 🧪 Testing

Los tests cubren:
- Autenticación exitosa y fallida
- CRUD de productos
- Validaciones
- Middlewares

Ejecuta `npm test` para correr todos los tests.

## 🔒 Seguridad

- **JWT**: Tokens con expiración
- **bcryptjs**: Hasheo de contraseñas
- **Helmet**: Headers de seguridad
- **CORS**: Control de origen cruzado
- **Rate Limiting**: Límite de solicitudes (100 por 15 min)

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

MIT License - ver LICENSE para más detalles.
- estudiante / est2025 (activo)
- inactivo / noactivo1 (inactivo)

### Documentación

Accede a `http://localhost:3000/api-docs` para ver la documentación interactiva.

### Pruebas

Ejecuta tests:
```
npm test
```

O usa el archivo `api-tests.http` con la extensión REST Client de VS Code para probar endpoints.

## Estructura del Proyecto

```
backend/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── tests/
│   ├── utils/
│   └── validators/
├── .env
├── .env.example
├── package.json
└── README.md
```

## Tecnologías

- Node.js
- Express
- JWT
- bcryptjs
- Jest
- Swagger

## Licencia

Este proyecto es para fines educativos.