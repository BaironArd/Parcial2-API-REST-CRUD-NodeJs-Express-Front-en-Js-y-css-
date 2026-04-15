// Middleware de autenticación
// Verifica que el usuario esté autenticado mediante token JWT

const jwt = require('jsonwebtoken'); // Librería para manejar JWT
const { secret } = require('../config/jwt'); // Clave secreta para verificar tokens

// Middleware que verifica el token JWT en el header Authorization
const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization; // Obtener header de autorización

  if (!header) {
    return next({ code: 401, message: "Token requerido" }); // Error si no hay header
  }

  const token = header.split(' ')[1]; // Extraer token del header (formato "Bearer <token>")

  try {
    const decoded = jwt.verify(token, secret); // Verificar y decodificar token
    req.user = decoded; // Agregar datos del usuario decodificado a la request
    next(); // Continuar al siguiente middleware
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return next({
        code: 401,
        message: "Token expirado", // Error si token expiró
        errorCode: "TOKEN_EXPIRED"
      });
    }

    next({
      code: 401,
      message: "Token inválido", // Error si token inválido
      errorCode: "INVALID_TOKEN"
    });
  }
};

module.exports = authMiddleware; // Exportar el middleware de autenticación