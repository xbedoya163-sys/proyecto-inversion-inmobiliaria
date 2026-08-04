const mongoose = require('mongoose');

const ProspectoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  email: { type: String, required: true },
  telefono: { type: String, required: true },
  montoInversion: { type: String },
  tipoProyecto: { type: String },
  mensaje: { type: String },
  fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Prospecto', ProspectoSchema);