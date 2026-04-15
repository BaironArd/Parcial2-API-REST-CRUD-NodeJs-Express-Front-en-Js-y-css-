// Configuración de Swagger para documentación de la API
// Genera documentación automática basada en comentarios en las rutas

const swaggerJSDoc = require('swagger-jsdoc'); // Librería para generar specs de Swagger
const swaggerUi = require('swagger-ui-express'); // UI para visualizar la documentación

const options = {
  definition: {
    openapi: '3.0.0', // Versión de OpenAPI
    info: {
      title: 'API CRUD Productos', // Título de la API
      version: '1.0.0', // Versión
      description: 'API para gestión de productos con autenticación JWT' // Descripción
    },
    servers: [
      {
        url: 'http://localhost:3000/api' // URL base de la API
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: { // Esquema de seguridad JWT
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [
      {
        bearerAuth: [] // Aplicar autenticación a todas las rutas
      }
    ]
  },
  apis: ['./src/routes/*.js'] // Archivos donde buscar comentarios de Swagger
};

const specs = swaggerJSDoc(options); // Generar especificaciones

module.exports = { swaggerUi, specs }; // Exportar UI y specs para usar en app.js