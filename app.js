const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const permissionsRoutes = require('./routes/permissionsRoutes');

const app = express();

// Configurar conexión a MongoDB
mongoose.connect('mongodb+srv://djsoftwaregt:adminapi@testapi.qwpa0qi.mongodb.net/?retryWrites=true&w=majority&appName=testapi', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

mongoose.connection.on('error', (err) => {
  console.error('Error en la conexión a MongoDB:', err);
});

// Middleware
app.use(bodyParser.json());

// Rutas de autenticación
app.use('/api/auth', authRoutes);

// Rutas de permisos
app.use('/api/permissions', permissionsRoutes);

// Puerto de escucha
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor en ejecución en el puerto ${PORT}`);
});
