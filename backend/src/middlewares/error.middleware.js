// Middleware de manejo de errores
// Captura y formatea errores para respuestas consistentes

const errorMiddleware = (err, req, res, next) => {
  res.status(err.code || 500).json({ // Responder con código de error
    error: {
      code: err.errorCode || err.code || 500, // Código de error personalizado o genérico
      message: err.message || "Error interno" // Mensaje de error
    }
  });
};

module.exports = errorMiddleware; // Exportar el middleware de errores