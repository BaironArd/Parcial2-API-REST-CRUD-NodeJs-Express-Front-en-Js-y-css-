// Middleware de roles
// Verifica que el usuario esté activo para acceder a recursos

const roleMiddleware = (req, res, next) => {
  if (!req.user.activo) { // Verificar si el usuario está activo
    return next({ code: 403, message: "Usuario inactivo" }); // Denegar acceso si inactivo
  }
  next(); // Permitir acceso si activo
};

module.exports = roleMiddleware; // Exportar el middleware de roles