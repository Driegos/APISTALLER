const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const permissionsController = require('../controllers/permissionsController');

// Ruta para consultar los permisos y roles del usuario
router.get('/user/permissions', authMiddleware.verifyToken, permissionsController.getUserPermissions);

module.exports = router;


// curl -X GET \
//   http://localhost:3000/api/permissions/user/permissions \
//   -H 'x-auth-token: tu_token_jwt_aqui'
