// routes/authRoutes.js

const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authMiddleware = require('../middleware/authMiddleware');
const authController = require('../controllers/authController');
const meController = require('../controllers/meController'); // Importa el nuevo controlador


router.post(
  '/register',
  [
    body('username').isLength({ min: 5 }).withMessage('El nombre de usuario debe tener al menos 5 caracteres'),
    body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
  ],
  authController.register
);

router.post('/login', authController.login);
// Ruta para obtener los detalles del usuario autenticado

// router.get('/me', authMiddleware.verifyToken, meController.getAuthenticatedUser);

router.get('/me', authMiddleware.verifyToken, authController.getUser);

module.exports = router;
