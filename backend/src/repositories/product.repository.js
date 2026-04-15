// Repositorio de productos
// Maneja el acceso a datos de productos usando almacenamiento en memoria

const products = require('../data/products.data'); // Datos de productos (en memoria)

let nextId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1; // ID siguiente para nuevos productos

// Función para obtener todos los productos
const findAll = () => products;

// Función para encontrar un producto por ID
const findById = (id) => products.find(p => p.id == id);

// Función para crear un nuevo producto
const create = (productData) => {
  const newProduct = { id: nextId++, ...productData }; // Asignar ID y combinar con datos
  products.push(newProduct); // Agregar a la lista
  return newProduct;
};

// Función para actualizar un producto existente
const update = (id, data) => {
  const product = products.find(p => p.id == id); // Encontrar producto
  if (!product) return null; // Retornar null si no existe

  Object.assign(product, data); // Actualizar propiedades
  return product;
};

// Función para eliminar un producto
const remove = (id) => {
  const index = products.findIndex(p => p.id == id); // Encontrar índice
  if (index === -1) return false; // Retornar false si no existe

  products.splice(index, 1); // Eliminar del array
  return true;
};

module.exports = { findAll, findById, create, update, remove }; // Exportar funciones del repositorio