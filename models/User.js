// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  currentToken: String, // Nuevo campo para el token actual
});

module.exports = mongoose.model('User', userSchema);
