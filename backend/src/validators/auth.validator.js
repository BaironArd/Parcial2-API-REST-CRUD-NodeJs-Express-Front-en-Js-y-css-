// Validador para autenticación
// Verifica que los datos de login sean válidos

const validateAuth = (req, res, next) => {
  const { usuario, password } = req.body; // Extraer datos del body

  if (!usuario || !password) { // Verificar que ambos campos estén presentes
    return next({ code: 400, message: "Usuario y contraseña son obligatorios" }); // Error si faltan
  }

  next(); // Continuar si válidos
};

module.exports = validateAuth; // Exportar validador de autenticación