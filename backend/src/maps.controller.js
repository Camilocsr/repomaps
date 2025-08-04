const mapboxService = require('./mapbox.service');

class MapsController {
  async geocoding(req, res) {
    try {
      const { query } = req.query;
      
      if (!query) {
        return res.status(400).json({ 
          error: 'El parámetro query es requerido' 
        });
      }

      const result = await mapboxService.geocoding(query);
      res.json(result);
    } catch (error) {
      console.error('Error en geocoding controller:', error);
      res.status(500).json({ 
        error: error.message || 'Error interno del servidor' 
      });
    }
  }

  async reverseGeocoding(req, res) {
    try {
      const { lat, lng } = req.query;
      
      if (!lat || !lng) {
        return res.status(400).json({ 
          error: 'Los parámetros lat y lng son requeridos' 
        });
      }

      const result = await mapboxService.reverseGeocoding(parseFloat(lng), parseFloat(lat));
      res.json(result);
    } catch (error) {
      console.error('Error en reverse geocoding controller:', error);
      res.status(500).json({ 
        error: error.message || 'Error interno del servidor' 
      });
    }
  }

  async directions(req, res) {
    try {
      const { coordinates } = req.body;
      
      if (!coordinates || !Array.isArray(coordinates) || coordinates.length < 2) {
        return res.status(400).json({ 
          error: 'Se requieren al menos 2 coordenadas en formato [[lng,lat], [lng,lat]]' 
        });
      }

      const result = await mapboxService.directions(coordinates);
      res.json(result);
    } catch (error) {
      console.error('Error en directions controller:', error);
      res.status(500).json({ 
        error: error.message || 'Error interno del servidor' 
      });
    }
  }
}

module.exports = new MapsController();