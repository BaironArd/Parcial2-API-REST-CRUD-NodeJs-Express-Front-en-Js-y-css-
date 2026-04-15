// Servicio de autenticación
// Contiene la lógica de negocio para login y manejo de tokens

const userRepository = require('../repositories/user.repository'); // Repositorio para acceder a datos de usuarios
const generateToken = require('../utils/generateToken'); // Utilidad para generar tokens JWT

// Función para autenticar a un usuario
// Valida credenciales y genera token de acceso
const login = ({ usuario, password }) => {
  const user = userRepository.findByCredentials(usuario, password); // Buscar usuario por credenciales

  if (!user) {
    throw {
      code: 401,
      message: "Usuario o contraseña incorrectos", // Error si credenciales inválidas
      errorCode: "INVALID_CREDENTIALS"
    };
  }

  const payload = {
    sub: user.id, // ID del usuario
    usuario: user.usuario, // Nombre de usuario
    activo: user.activo // Estado activo del usuario
  };

  const token = generateToken(payload); // Generar token JWT

  return {
    access_token: token, // Token de acceso
    token_type: "Bearer", // Tipo de token
    expires_in: 3600 // Tiempo de expiración en segundos
  };
};

module.exports = { login }; // Exportar función de login