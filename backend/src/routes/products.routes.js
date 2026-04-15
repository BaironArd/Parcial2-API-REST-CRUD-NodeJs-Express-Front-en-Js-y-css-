// Rutas de productos
// Define las rutas CRUD para productos con autenticación y validación

const express = require('express');
const router = express.Router(); // Router de Express para rutas de productos
const ctrl = require('../controllers/products/products.controller'); // Controlador de productos
const auth = require('../middlewares/auth.middleware'); // Middleware de autenticación
const role = require('../middlewares/role.middleware'); // Middleware de roles
const validateProduct = require('../validators/product.validator'); // Validador de productos

// Aplicar middlewares de autenticación y roles a todas las rutas
router.use(auth, role);

/**
 * @swagger
 * /productos:
 *   get:
 *     summary: Obtener todos los productos
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: nombre
 *         schema:
 *           type: string
 *       - in: query
 *         name: estado
 *         schema:
 *           type: string
 *       - in: query
 *         name: subcategoria
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de productos
 */
// Ruta GET para obtener todos los productos con filtros y paginación
router.get('/productos', ctrl.getAll);

/**
 * @swagger
 * /productos/{id}:
 *   get:
 *     summary: Obtener producto por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Producto encontrado
 *       404:
 *         description: Producto no encontrado
 */
// Ruta GET para obtener un producto específico por ID
router.get('/productos/:id', ctrl.getById);

/**
 * @swagger
 * /productos:
 *   post:
 *     summary: Crear un nuevo producto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               subcategoria:
 *                 type: string
 *               precio:
 *                 type: number
 *               precioxcantidad:
 *                 type: number
 *               estado:
 *                 type: string
 *                 enum: [activo, inactivo]
 *     responses:
 *       201:
 *         description: Producto creado
 */
// Ruta POST para crear un nuevo producto con validación
router.post('/productos', validateProduct, ctrl.create);

/**
 * @swagger
 * /productos/{id}:
 *   put:
 *     summary: Actualizar producto
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               subcategoria:
 *                 type: string
 *               precio:
 *                 type: number
 *               precioxcantidad:
 *                 type: number
 *               estado:
 *                 type: string
 *                 enum: [activo, inactivo]
 *     responses:
 *       200:
 *         description: Producto actualizado
 */
// Ruta PUT para actualizar un producto existente con validación
router.put('/productos/:id', validateProduct, ctrl.update);

/**
 * @swagger
 * /productos/{id}:
 *   delete:
 *     summary: Eliminar producto
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Producto eliminado
 */
// Ruta DELETE para eliminar un producto por ID
router.delete('/productos/:id', ctrl.remove);

module.exports = router; // Exportar el router de productos