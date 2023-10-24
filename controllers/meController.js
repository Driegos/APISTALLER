// controllers/meController.js
const User = require('../models/User');

// Controlador para obtener los detalles del usuario autenticado
exports.getAuthenticatedUser = async (req, res) => {
  try {
    // Obtener el usuario autenticado desde el token JWT
    const user = await User.findById(req.user.id).select('-password');

    if (!user) {
      return res.status(404).json({ msg: 'Usuario no encontrado' });
    }

    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
};
