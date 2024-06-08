// authController.js

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User'); // Asegúrate de que la ruta sea correcta

// Función para manejar errores
const handleError = (res, err) => {
  console.error(err.message);
  res.status(500).send('Error de servidor');
};

// Método para iniciar sesión de un usuario
const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    let user = await User.findOne({ username });

    if (!user) {
      return res.status(400).json({ msg: 'Credenciales no válidas' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: 'Credenciales no válidas' });
    }

    const payload = {
      user: {
        id: user.id,
      },
    };

    jwt.sign(payload, 'claveSecreta', { expiresIn: 100 }, (err, token) => {
      if (err) throw err;

      // Almacena el nuevo token en el campo currentToken del usuario
      user.currentToken = token;
      user.save(); // Guarda el usuario con el token actualizado

      res.json({ token });
    });

  } catch (err) {
    handleError(res, err);
  }
};

module.exports = { login };


// 2. **Inicio de Sesión de Usuario**:

//    ```bash
//    curl -X POST -H "Content-Type: application/json" -d '{"username": "usuario2", "password": "contraseña456"}' http://localhost:5000/api/auth/login
//    ```

//    Esto iniciará sesión con el usuario "usuario2" y la contraseña "contraseña456" y devolverá un token JWT válido que puedes usar para acceder a la ruta protegida.
