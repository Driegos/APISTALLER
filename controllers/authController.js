// controllers/authController.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');
const nodemailer = require('nodemailer');
const fs = require('fs');
// Registro de usuario


const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'Gmail',
    auth: {
      user: 'dcorderom2@miumg.edu.gt',
      pass: 'fcovwtuwoxocxqjj',
    },
  });
};

const handleError = (res, err) => {
  console.error(err.message);
  res.status(500).send('Error de servidor');
};

const sendConfirmationEmail = (user) => {
  const transporter = createTransporter();
  const htmlContent = fs.readFileSync('correo.html', 'utf-8');
  const mailOptions = {
    from: 'dcorderom2@miumg.edu.gt',
    to: 'diegomazariegoss@gmail.com',
    subject: 'Confirmación de registro',
    html: htmlContent,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      handleError(res, error);
    } else {
      console.log('Correo de confirmación enviado:', info.response);
    }
  });
};

exports.register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, password } = req.body;

  try {
    let user = await User.findOne({ username });

    if (user) {
      return res.status(400).json({ msg: 'El usuario ya existe' });
    }

    user = new User({ username, password });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();

    sendConfirmationEmail(user);

    const payload = {
      user: {
        id: user.id,
      },
    };

    jwt.sign(payload, 'claveSecreta', { expiresIn: 100 }, (err, token) => {
      if (err) {
        handleError(res, err);
      } else {
        user.currentToken = token;
        user.save();
        res.json({ token });
      }
    });
  } catch (err) {
    handleError(res, err);
  }
};

// Inicio de sesión de usuario
exports.login = async (req, res) => {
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
      user.save();
  
      res.json({ token });
    });
  
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error de servidor');
  }
};

// Obtener el usuario actual
exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error de servidor');
  }
};


// 1. **Registro de Usuario**:

//    ```bash
//    curl -X POST -H "Content-Type: application/json" -d '{"username": "usuario2", "password": "contraseña456"}' http://localhost:5000/api/auth/register
//    ```

//    Esto registrará un nuevo usuario con el nombre de usuario "usuario2" y la contraseña "contraseña456".

// 2. **Inicio de Sesión de Usuario**:

//    ```bash
//    curl -X POST -H "Content-Type: application/json" -d '{"username": "usuario2", "password": "contraseña456"}' http://localhost:5000/api/auth/login
//    ```

//    Esto iniciará sesión con el usuario "usuario2" y la contraseña "contraseña456" y devolverá un token JWT válido que puedes usar para acceder a la ruta protegida.

// 3. **Acceso a la Ruta Protegida** (sustituye `<token>` con el token JWT que obtuviste al iniciar sesión):

//    ```bash
//    curl -H "x-auth-token: <token>" http://localhost:5000/api/auth/me
//    ```

//    Esto accederá a la ruta protegida y devolverá la información del usuario autenticado.

// 4. **Cerrar Sesión de Usuario** (sustituye `<token>` con el token JWT que obtuviste al iniciar sesión):

//    ```bash
//    curl -X POST -H "x-auth-token: <token>" http://localhost:5000/api/auth/logout
//    ```

//    Esto cerrará la sesión del usuario al invalidar el token JWT.

// 5. **Obtener una lista de Usuarios** (esto es solo un ejemplo; en un entorno de producción, probablemente desearías restringir esto a roles de administrador):

//    ```bash
//    curl -H "x-auth-token: <token>" http://localhost:5000/api/auth/users
//    ```
