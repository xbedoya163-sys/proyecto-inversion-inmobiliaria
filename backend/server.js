const express = require('express');
const cors = require('cors');
require('dotenv').config();

const conectarDB = require('./config/db');
const prospectoRoutes = require('./routes/prospectoRoutes');

const app = express();

// 1. Conectar a MongoDB (usa la URI de Atlas configurada en .env)
conectarDB();

// 2. Middlewares
app.use(cors());
app.use(express.json());

// 3. Rutas
app.get('/', (req, res) => {
  res.send('API corriendo correctamente en Render');
});

app.use('/api/prospectos', prospectoRoutes);

// 4. Iniciar Servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en el puerto ${PORT}`);
});