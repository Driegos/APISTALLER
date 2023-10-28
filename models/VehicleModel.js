const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const VehicleSchema = new Schema({
  numeroPlaca: String,
  chasis: String,
  emailCliente: String,
  sucursal: String,
});

const VehicleModel = mongoose.model('Vehicle', VehicleSchema);

module.exports = VehicleModel;
