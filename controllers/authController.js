// Importar los módulos necesarios
const bcrypt = require('bcrypt'); // Para encriptar contraseñas
const jwt = require('jsonwebtoken'); // Para generar y verificar tokens JWT
const { validationResult } = require('express-validator'); // Para validar datos de entrada
const User = require('../models/User'); // Modelo de usuario definido en '../models/User'
const nodemailer = require('nodemailer'); // Para enviar correos electrónicos
const fs = require('fs'); // Para leer archivos del sistema de archivos
// Función para crear un transportador de nodemailer
const path = require('path');



const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'Gmail', // Utiliza el servicio de Gmail
    auth: {
      user: '*****@******', // Correo electrónico de autenticación
      pass: '*************', // Contraseña de aplicación de Gmail (considerar usar variables de entorno)
    },
  });
};

// Función para manejar errores
const handleError = (res, err) => {
  console.error(err.message); // Imprime el mensaje de error en la consola
  res.status(500).send('Error de servidor'); // Envía una respuesta de error de servidor
};

// Función para enviar un correo de confirmación
const sendConfirmationEmail = (user) => {
  const transporter = createTransporter(); // Crea un transportador de nodemailer
  const filePath = path.join(__dirname, '../tools/correo.html');
  const htmlContent =  fs.readFileSync(filePath, 'utf-8'); // Lee el contenido del correo desde un archivo HTML
  const mailOptions = {
    from: '****************', // Dirección de correo del remitente
    to: '**********', // Dirección de correo del destinatario (considerar parametrizar)
    subject: 'Confirmación de registro', // Asunto del correo
    html: htmlContent, // Contenido HTML del correo
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      handleError(res, error); // Maneja el error si ocurre
    } else {
      console.log('Correo de confirmación enviado:', info.response); // Muestra un mensaje de éxito
    }
  });
};

// Método para registrar un usuario
exports.register = async (req, res) => {
  const errors = validationResult(req); // Valida los datos de entrada
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() }); // Si hay errores, devuelve una respuesta con los errores
  }

  const { username, password } = req.body; // Extrae el nombre de usuario y la contraseña del cuerpo de la solicitud

  try {
    let user = await User.findOne({ username }); // Busca si el usuario ya existe

    if (user) {
      return res.status(400).json({ msg: 'El usuario ya existe' }); // Si el usuario existe, devuelve un mensaje de error
    }

    user = new User({ username, password }); // Crea un nuevo usuario

    const salt = await bcrypt.genSalt(10); // Genera una sal para encriptar la contraseña
    user.password = await bcrypt.hash(password, salt); // Encripta la contraseña

    await user.save(); // Guarda el usuario en la base de datos

    sendConfirmationEmail(user); // Envía un correo de confirmación

    const payload = {
      user: {
        id: user.id,
      },
    };

    jwt.sign(payload, 'claveSecreta', { expiresIn: 100 }, (err, token) => {
      if (err) {
        handleError(res, err); // Maneja el error si ocurre
      } else {
        user.currentToken = token; // Almacena el token en el usuario
        user.save(); // Guarda el usuario con el token actualizado
        res.json({ token }); // Devuelve el token como respuesta
      }
    });
  } catch (err) {
    handleError(res, err); // Maneja cualquier error que ocurra
  }
};

// Método para obtener el usuario actual
exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password'); // Busca el usuario por su ID y excluye la contraseña
    res.json(user); // Devuelve el usuario como respuesta
  } catch (err) {
    console.error(err.message); // Imprime el mensaje de error en la consola
    res.status(500).send('Error de servidor'); // Envía una respuesta de error de servidor
  }
};


