// Utilidades auxiliares
// Funciones helper para validaciones y sanitización

// Función para validar si un ID es válido (número positivo)
const isValidId = (id) => {
  return !isNaN(id) && id > 0; // Verificar que sea número y mayor a 0
};

// Función para sanitizar strings (remover espacios en blanco)
const sanitizeString = (str) => {
  return str ? str.trim() : ''; // Retornar string limpio o vacío
};

module.exports = { isValidId, sanitizeString }; // Exportar funciones helper