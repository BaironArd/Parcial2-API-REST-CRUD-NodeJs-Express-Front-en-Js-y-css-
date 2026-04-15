// Configuración de variables de entorno
// Valores por defecto si no se definen en .env

module.exports = {
  PORT: process.env.PORT || 3000, // Puerto del servidor
  JWT_SECRET: process.env.JWT_SECRET || "supersecretkey", // Clave secreta para JWT
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "1h" // Tiempo de expiración del token JWT
};