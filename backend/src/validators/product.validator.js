// Validador para productos
// Verifica que los datos de producto cumplan con las reglas de validación

const validateProduct = (req, res, next) => {
  const { nombre, descripcion, subcategoria, precio, precioxcantidad, estado } = req.body; // Extraer campos del body

  const errors = []; // Array para acumular errores

  // Validaciones de campos obligatorios
  if (!nombre) errors.push({ field: "nombre", message: "Obligatorio" });
  if (!descripcion) errors.push({ field: "descripcion", message: "Obligatorio" });
  if (!subcategoria) errors.push({ field: "subcategoria", message: "Obligatorio" });

  // Validación de precio
  if (precio == null || precio <= 0) {
    errors.push({ field: "precio", message: "Debe ser positivo" });
  }

  // Validación de precio por cantidad
  if (precioxcantidad == null || precioxcantidad <= 0) {
    errors.push({ field: "precioxcantidad", message: "Debe ser positivo" });
  }

  // Validación de estado
  if (!["activo", "inactivo"].includes(estado)) {
    errors.push({ field: "estado", message: "Solo 'activo' o 'inactivo'" });
  }

  if (errors.length > 0) { // Si hay errores, devolverlos
    return next({
      code: 400,
      message: "Datos inválidos",
      details: errors // Detalles de errores por campo
    });
  }

  next(); // Continuar si no hay errores
};

module.exports = validateProduct; // Exportar validador de productos