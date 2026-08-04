const Prospecto = require('../models/Prospecto');

// Guardar nuevo prospecto
exports.crearProspecto = async (req, res) => {
  try {
    const nuevoProspecto = new Prospecto(req.body);
    await nuevoProspecto.save();
    res.status(201).json({ mensaje: 'Información registrada con éxito' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al guardar la información' });
  }
};

// Obtener todos los prospectos
exports.obtenerProspectos = async (req, res) => {
  try {
    const prospectos = await Prospecto.find().sort({ fecha: -1 });
    res.json(prospectos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener prospectos' });
  }
};