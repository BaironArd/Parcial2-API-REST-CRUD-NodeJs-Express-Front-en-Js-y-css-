// Índice de rutas
// Combina todas las rutas de la aplicación en un solo router

const express = require('express');
const router = express.Router(); // Router principal que agrupa todas las rutas

const authRoutes = require('./auth.routes'); // Rutas de autenticación
const productRoutes = require('./products.routes'); // Rutas de productos

// Montar las rutas de autenticación
router.use(authRoutes);
// Montar las rutas de productos
router.use(productRoutes);

module.exports = router; // Exportar el router combinado