// Middleware para rutas no encontradas
// Maneja solicitudes a rutas que no existen

module.exports = (req, res) => {
  res.status(404).json({ // Responder con 404
    error: {
      code: 404, // Código de error
      message: "Ruta no encontrada" // Mensaje descriptivo
    }
  });
};