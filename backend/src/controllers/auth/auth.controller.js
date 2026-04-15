// Controlador para las operaciones de autenticación
// Maneja las solicitudes relacionadas con login de usuarios

const authService = require('../../services/auth.service'); // Servicio que contiene la lógica de autenticación

// Función para manejar el login de usuarios
// Recibe email y password, valida y devuelve token si es correcto
const login = (req, res, next) => {
  try {
    const result = authService.login(req.body); // Llamar al servicio de login
    res.json({ data: result }); // Responder con el resultado (token)
  } catch (err) {
    next(err); // Pasar errores al middleware de manejo de errores
  }
};

module.exports = { login }; // Exportar la función de login