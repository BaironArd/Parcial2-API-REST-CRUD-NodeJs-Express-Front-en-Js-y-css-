// Configuración específica para JWT
// Usa las variables de entorno para la clave y expiración

const env = require('./env');

module.exports = {
  secret: env.JWT_SECRET, // Clave secreta para firmar tokens
  expiresIn: env.JWT_EXPIRES_IN // Tiempo de expiración de los tokens
};