// Utilidad para generar tokens JWT
// Crea tokens de acceso con payload y configuración

const jwt = require('jsonwebtoken'); // Librería JWT
const { secret, expiresIn } = require('../config/jwt'); // Configuración del token

// Función para generar un token JWT
const generateToken = (payload) => {
  return jwt.sign(payload, secret, { expiresIn }); // Firmar token con payload, clave y expiración
};

module.exports = generateToken; // Exportar función generadora de tokens