// Controlador para las operaciones CRUD de productos
// Maneja las solicitudes HTTP relacionadas con productos

const productService = require('../../services/product.service'); // Servicio que contiene la lógica de negocio para productos

// Función para obtener todos los productos con filtros y paginación
// Soporta query params como search, category, page, limit
const getAll = (req, res, next) => {
  try {
    const data = productService.getAll(req.query); // Obtener productos con filtros
    res.json({ data }); // Responder con la lista de productos
  } catch (err) {
    next(err); // Manejar errores
  }
};

// Función para obtener un producto específico por ID
const getById = (req, res, next) => {
  try {
    const data = productService.getById(req.params.id); // Buscar producto por ID
    res.json({ data }); // Responder con el producto encontrado
  } catch (err) {
    next(err); // Manejar errores
  }
};

// Función para crear un nuevo producto
const create = (req, res, next) => {
  try {
    const data = productService.create(req.body); // Crear producto con datos del body
    res.status(201).json({ data }); // Responder con el producto creado
  } catch (err) {
    next(err); // Manejar errores
  }
};

// Función para actualizar un producto existente
const update = (req, res, next) => {
  try {
    const data = productService.update(req.params.id, req.body); // Actualizar producto por ID
    res.json({ data }); // Responder con el producto actualizado
  } catch (err) {
    next(err); // Manejar errores
  }
};

// Función para eliminar un producto
const remove = (req, res, next) => {
  try {
    productService.remove(req.params.id); // Eliminar producto por ID
      res.json({
        data: {
          message: "Producto eliminado exitosamente" // Mensaje de confirmación
        }
      });
  } catch (err) {
    next(err); // Manejar errores
  }
};

module.exports = { getAll, getById, create, update, remove }; // Exportar todas las funciones del controlador