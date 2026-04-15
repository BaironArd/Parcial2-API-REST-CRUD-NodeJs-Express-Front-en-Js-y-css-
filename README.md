# Proyecto CRUD API + Frontend

Este proyecto es una aplicación full-stack para la gestión de un catálogo de productos con autenticación JWT. Consiste en una API REST desarrollada en Node.js/Express y un frontend en JavaScript vanilla que consume la API.

## 🚀 Características Principales

- **Autenticación JWT**: Sistema seguro de login con tokens de acceso.
- **CRUD Completo**: Operaciones de crear, leer, actualizar y eliminar productos.
- **Filtros y Paginación**: Búsqueda avanzada y navegación por páginas.
- **Validaciones**: Tanto en backend como frontend para datos consistentes.
- **Documentación API**: Swagger UI para explorar endpoints.
- **Interfaz Responsiva**: Frontend moderno con Bootstrap.
- **Tests**: Cobertura de pruebas unitarias e integración.

## 🛠 Tecnologías Utilizadas

### Backend
- **Node.js** - Entorno de ejecución
- **Express.js** - Framework web
- **JWT** - Autenticación
- **bcryptjs** - Hasheo de contraseñas
- **Jest/Supertest** - Testing
- **Swagger** - Documentación API
- **CORS, Helmet, express-rate-limit** - Seguridad

### Frontend
- **JavaScript (ES6+)** - Lógica de aplicación
- **HTML5/CSS3** - Estructura y estilos
- **Bootstrap 5** - Framework CSS
- **Fetch API** - Comunicación con API

## 📋 Requisitos Previos

- Node.js (versión 16 o superior)
- npm o yarn
- Navegador web moderno

## 🚀 Instalación y Ejecución

### 1. Clonar el Repositorio
```bash
git clone https://github.com/tu-usuario/proyecto-crud-api-frontend.git
cd proyecto-crud-api-frontend
```

### 2. Configurar el Backend
```bash
cd backend
npm install
```

Crear archivo `.env` en `backend/`:
```env
PORT=3000
JWT_SECRET=tu_clave_secreta_muy_segura_aqui
JWT_EXPIRES_IN=1h
```

### 3. Ejecutar el Backend
```bash
npm start
# O para desarrollo:
npm run dev
```

El backend estará disponible en `http://localhost:3000`

### 4. Configurar el Frontend
```bash
cd ../frontend
# El frontend no requiere instalación adicional
```

### 5. Ejecutar el Frontend
Abre `frontend/public/index.html` en tu navegador web.

## 📁 Estructura del Proyecto

```
proyecto-crud-api-frontend/
├── backend/                 # API REST
│   ├── src/
│   │   ├── app.js          # Configuración Express
│   │   ├── server.js       # Inicio del servidor
│   │   ├── config/         # Configuraciones
│   │   ├── controllers/    # Controladores
│   │   ├── services/       # Lógica de negocio
│   │   ├── repositories/   # Acceso a datos
│   │   ├── routes/         # Definición de rutas
│   │   ├── middlewares/    # Middlewares
│   │   ├── utils/          # Utilidades
│   │   ├── validators/     # Validadores
│   │   ├── data/           # Datos en memoria
│   │   ├── docs/           # Swagger
│   │   └── tests/          # Pruebas
│   ├── package.json
│   └── README.md
├── frontend/                # Aplicación cliente
│   ├── public/
│   │   └── index.html      # Página principal
│   ├── src/
│   │   ├── js/             # Scripts JavaScript
│   │   └── css/            # Estilos
│   └── README.md
├── README.md               # Este archivo
└── package.json            # (si aplica)
```

## 🔐 Usuarios de Prueba

- **admin** / **admin123** (activo)
- **estudiante** / **est2025** (activo)
- **inactivo** / **noactivo1** (inactivo)

## 📖 Documentación Adicional

- **[Backend README](backend/README.md)** - Detalles específicos del API
- **[Frontend README](frontend/README.md)** - Detalles específicos del cliente

## 🧪 Ejecutar Tests

```bash
cd backend
npm test
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Contacto

Si tienes preguntas o sugerencias, por favor abre un issue en este repositorio.