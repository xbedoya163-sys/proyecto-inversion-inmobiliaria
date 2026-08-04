const express = require('express');
const router = express.Router();
const prospectoController = require('../controllers/prospectoController');

router.post('/', prospectoController.crearProspecto);
router.get('/', prospectoController.obtenerProspectos);

module.exports = router;