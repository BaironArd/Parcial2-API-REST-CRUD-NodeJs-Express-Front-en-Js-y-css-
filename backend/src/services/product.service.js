// Servicio de productos
// Contiene la lógica de negocio para operaciones CRUD de productos

const productRepository = require('../repositories/product.repository'); // Repositorio para acceder a datos de productos

// Función para obtener todos los productos con filtros y paginación
// Aplica filtros por nombre, estado, subcategoría y pagina los resultados
const getAll = (query) => {
  let result = [...productRepository.findAll()]; // Obtener todos los productos

  // Filtrar por nombre si se proporciona
  if (query.nombre) {
    result = result.filter(p => p.nombre.toLowerCase().includes(query.nombre.toLowerCase()));
  }

  // Filtrar por estado si se proporciona
  if (query.estado) {
    result = result.filter(p => p.estado === query.estado);
  }

  // Filtrar por subcategoría si se proporciona
  if (query.subcategoria) {
    result = result.filter(p => p.subcategoria === query.subcategoria);
  }

  const total = result.length; // Total de productos después de filtros

  // Configurar paginación
  const page = parseInt(query.page) || 1; // Página actual (por defecto 1)
  const limit = parseInt(query.limit) || 10; // Límite por página (por defecto 10)
  const totalPages = Math.ceil(total / limit); // Total de páginas

  const start = (page - 1) * limit; // Índice de inicio para slicing
  const end = start + limit; // Índice de fin para slicing

  return {
    data: result.slice(start, end), // Productos de la página actual
    pagination: {
      page,
      limit,
      total,
      totalPages
    }
  };
};

// Función para obtener un producto por ID
const getById = (id) => {
  const product = productRepository.findById(id); // Buscar producto en el repositorio
  if (!product) throw { code: 404, message: "Producto no encontrado" }; // Error si no existe
  return product;
};

// Función para crear un nuevo producto
const create = (data) => {
  return productRepository.create(data); // Crear producto en el repositorio
};

// Función para actualizar un producto existente
const update = (id, data) => {
  const product = productRepository.update(id, data); // Actualizar producto en el repositorio
  if (!product) throw { code: 404, message: "Producto no encontrado" }; // Error si no existe
  return product;
};

// Función para eliminar un producto
const remove = (id) => {
  const success = productRepository.remove(id); // Eliminar producto del repositorio
  if (!success) throw { code: 404, message: "Producto no encontrado" }; // Error si no existe
};

module.exports = { getAll, getById, create, update, remove }; // Exportar todas las funciones del servicio