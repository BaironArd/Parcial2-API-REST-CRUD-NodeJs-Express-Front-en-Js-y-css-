// Archivo principal de configuración de la aplicación Express
// Aquí se configura el servidor, middlewares, rutas y manejo de errores

require('dotenv').config(); // Cargar variables de entorno desde .env
const express = require('express'); // Framework para crear la API
const cors = require('cors'); // Middleware para permitir solicitudes desde otros dominios
const helmet = require('helmet'); // Middleware de seguridad para headers HTTP
const rateLimit = require('express-rate-limit'); // Middleware para limitar el número de solicitudes
const { swaggerUi, specs } = require('./docs/swagger'); // Configuración de Swagger para documentación de la API
const app = express(); // Instancia principal de la aplicación Express
const routes = require('./routes'); // Importar todas las rutas de la API
const errorMiddleware = require('./middlewares/error.middleware'); // Middleware para manejar errores
const notFound = require('./middlewares/notFound.middleware'); // Middleware para rutas no encontradas

// Aplicar middlewares de seguridad y configuración básica
app.use(helmet()); // Configurar headers de seguridad
app.use(cors()); // Habilitar CORS para todas las rutas
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 })); // Limitar a 100 solicitudes por 15 minutos por IP

// Middleware para parsear JSON en las solicitudes
app.use(express.json());

// Ruta raíz para información básica de la API
app.get('/', (req, res) => {
  res.json({ message: "API corriendo. Ve a /api-docs para documentación o /health para estado." });
});

// Ruta de health check para verificar el estado del servidor
app.get('/health', (req, res) => {
  res.json({ status: "ok" });
});

// Configurar Swagger UI para documentación de la API
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Montar todas las rutas de la API bajo el prefijo /api
app.use('/api', routes);

// Middlewares para manejar errores y rutas no encontradas
app.use(notFound); // Manejar rutas que no existen
app.use(errorMiddleware); // Manejar errores generales de la aplicación

// Exportar la aplicación para ser usada en server.js
module.exports = app;