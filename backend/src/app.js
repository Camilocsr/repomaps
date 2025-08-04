require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mapsController = require('./maps.controller');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/geocoding', mapsController.geocoding);
app.get('/api/reverse', mapsController.reverseGeocoding);
app.post('/api/directions', mapsController.directions);

app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Endpoint no encontrado',
    availableEndpoints: [
      'GET /api/geocoding?query=direccion',
      'GET /api/reverse?lat=4.6&lng=-74.0',
      'POST /api/directions (body: {coordinates: [[lng,lat], [lng,lat]]})',
      'GET /health'
    ]
  });
});

app.use((error, req, res, next) => {
  console.error('Error no manejado:', error);
  res.status(500).json({ 
    error: 'Error interno del servidor' 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`🗺️  API endpoints disponibles:`);
  console.log(`   GET  /api/geocoding?query=direccion`);
  console.log(`   GET  /api/reverse?lat=4.6&lng=-74.0`);
  console.log(`   POST /api/directions`);
});