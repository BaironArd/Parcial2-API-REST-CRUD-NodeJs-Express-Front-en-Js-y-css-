// Utilidad de logging
// Proporciona funciones para registrar mensajes con timestamps

const logger = {
  info: (message) => console.log(`[INFO] ${new Date().toISOString()}: ${message}`), // Log de información
  error: (message) => console.error(`[ERROR] ${new Date().toISOString()}: ${message}`), // Log de errores
  warn: (message) => console.warn(`[WARN] ${new Date().toISOString()}: ${message}`) // Log de advertencias
};

module.exports = logger; // Exportar objeto logger