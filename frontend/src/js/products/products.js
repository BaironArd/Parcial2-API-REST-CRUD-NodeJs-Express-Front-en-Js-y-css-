// Módulo de productos
// Contiene funciones para interactuar con la API de productos

import request from '../api/api.js'; // Módulo de requests HTTP

// Función para obtener productos con filtros y paginación
export const getProducts = (params = {}) => {
  const query = new URLSearchParams(params).toString(); // Convertir params a query string
  return request(`/productos?${query}`); // GET a /productos con query
};

// Función para obtener un producto por ID
export const getProductById = (id) => request(`/productos/${id}`); // GET a /productos/{id}

// Función para crear un nuevo producto
export const createProduct = (data) => request('/productos', 'POST', data); // POST a /productos con data

// Función para actualizar un producto existente
export const updateProduct = (id, data) => request(`/productos/${id}`, 'PUT', data); // PUT a /productos/{id} con data

// Función para eliminar un producto
export const deleteProduct = (id) => request(`/productos/${id}`, 'DELETE'); // DELETE a /productos/{id}