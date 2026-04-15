// Repositorio de usuarios
// Maneja el acceso a datos de usuarios para autenticación

const bcrypt = require('bcryptjs'); // Librería para hashear y comparar contraseñas
const users = require('../data/users.data'); // Datos de usuarios (en memoria)

// Función para encontrar un usuario por credenciales
// Compara usuario y contraseña hasheada
const findByCredentials = (usuario, password) => {
  const user = users.find(u => u.usuario === usuario); // Buscar usuario por nombre
  if (user && bcrypt.compareSync(password, user.password)) { // Verificar contraseña
    return user; // Retornar usuario si coincide
  }
  return null; // Retornar null si no coincide
};

module.exports = { findByCredentials }; // Exportar función de búsqueda por credenciales