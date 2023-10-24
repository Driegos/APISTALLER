// middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');
  
//require('dotenv').config(); // Cargar variables de entorno

exports.verifyToken = async (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) {
    return res.status(401).json({ msg: 'No hay token, autorización denegada' });
  }
  
  try {
    // console.log(`token ${token}`);
    // const decoded = jwt.verify(token, process.env.SECRET_KEY); // Utilizar la clave secreta desde las variables
    const decoded = jwt.verify(token, 'claveSecreta');
    // console.log(`decoded ${decoded.user.id}`);
     
    // console.log(`user ${decoded.user.err}`);
    const user = await User.findById(decoded.user.id);

    // console.log(`user.currentToken ${user.currentToken}`);
  
    if (!user) {
      return res.status(401).json({ msg: 'Token no válido, usuario no encontrado' });
    }

      // Verificar si el tiempo de expiración del token está por debajo del umbral (por ejemplo, menos de 5 minutos)
      const now = Date.now() / 1000;
      const tokenExp = decoded.exp;
      const tokenExpiryThreshold = 20; // 5 minutos en segundos
  
      if (tokenExp - now < tokenExpiryThreshold) {
        // Generar un nuevo token de acceso con un tiempo de expiración adecuado
        jwt.sign({ user: { id: user.id } }, 'claveSecreta', { expiresIn: 100 }, (err, newToken) => {
          if (err) throw err;
  
          // Actualizar el token actual del usuario en la base de datos
          user.currentToken = newToken;
          user.save();
  
          // Incluir el nuevo token en la respuesta
          res.setHeader('x-auth-token', newToken);
        });
      }
  
    // Verificar si el token en la solicitud coincide con el token actual del usuario
    if (token !== user.currentToken) {
      return res.status(401).json({ msg: 'Token no válido, inicia sesión nuevamente' });
    }
  
    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token no válido' });
  }
  
};
