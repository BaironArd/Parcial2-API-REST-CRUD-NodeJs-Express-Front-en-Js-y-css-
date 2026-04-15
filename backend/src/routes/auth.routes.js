// Rutas de autenticación
// Define las rutas relacionadas con login y autenticación de usuarios

const express = require('express');
const router = express.Router(); // Router de Express para estas rutas
const { login } = require('../controllers/auth/auth.controller'); // Controlador de autenticación
const validateAuth = require('../validators/auth.validator'); // Validador para datos de login

/**
 * @swagger
 * /auth:
 *   post:
 *     summary: Iniciar sesión
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               usuario:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Token de acceso
 *       401:
 *         description: Credenciales inválidas
 */
// Ruta POST para login, con validación y controlador
router.post('/auth', validateAuth, login);

module.exports = router; // Exportar el router de autenticación