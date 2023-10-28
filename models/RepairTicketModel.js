const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const RepairTicketSchema = new Schema({
  fechaReparacion: Date,
  tipoReparacion: String,
  costo: Number,
  vehiculo: String,
});

const RepairTicketModel = mongoose.model('RepairTicket', RepairTicketSchema);

module.exports = RepairTicketModel;
