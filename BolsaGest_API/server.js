require('dotenv').config();
const express = require('express');

const usuariosRoutes = require('./routes/usuarios.routes');
const insumosRoutes = require('./routes/insumos.routes');
const productosRoutes = require('./routes/productos.routes');
const produccionRoutes = require('./routes/produccion.routes');

const app = express();
app.use(express.json());

// CORS: permite que la app (navegador) pueda llamar a la API
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use('/api/usuarios', usuariosRoutes);
app.use('/api/insumos', insumosRoutes);
app.use('/api/productos', productosRoutes);
app.use('/api/produccion', produccionRoutes);

app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Servidor corriendo en http://localhost:' + PORT);
});