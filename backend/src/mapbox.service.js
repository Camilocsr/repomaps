const axios = require('axios');
const NodeCache = require('node-cache');

const cache = new NodeCache({ stdTTL: 300 });

class MapboxService {
  constructor() {
    this.accessToken = process.env.MAPBOX_ACCESS_TOKEN;
    this.baseURL = 'https://api.mapbox.com';
  }

  async geocoding(query) {
    try {
      const cacheKey = `geocoding_${query}`;
      const cachedResult = cache.get(cacheKey);
      
      if (cachedResult) {
        return cachedResult;
      }

      const response = await axios.get(
        `${this.baseURL}/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json`,
        {
          params: {
            access_token: this.accessToken,
            limit: 5,
            language: 'es'
          }
        }
      );

      const results = response.data.features.map(feature => ({
        id: feature.id,
        address: feature.place_name,
        coordinates: feature.center
      }));

      const result = { results };
      cache.set(cacheKey, result);
      
      return result;
    } catch (error) {
      console.error('Error en geocoding:', error.message);
      throw new Error('Error al buscar la dirección');
    }
  }

  async reverseGeocoding(longitude, latitude) {
    try {
      const cacheKey = `reverse_${longitude}_${latitude}`;
      const cachedResult = cache.get(cacheKey);
      
      if (cachedResult) {
        return cachedResult;
      }

      const response = await axios.get(
        `${this.baseURL}/geocoding/v5/mapbox.places/${longitude},${latitude}.json`,
        {
          params: {
            access_token: this.accessToken,
            language: 'es'
          }
        }
      );

      const result = {
        address: response.data.features[0]?.place_name || 'Dirección no encontrada',
        coordinates: [longitude, latitude]
      };

      cache.set(cacheKey, result);
      
      return result;
    } catch (error) {
      console.error('Error en reverse geocoding:', error.message);
      throw new Error('Error al obtener la dirección');
    }
  }

  async directions(coordinates) {
    try {
      const coordinatesString = coordinates.map(coord => coord.join(',')).join(';');
      const cacheKey = `directions_${coordinatesString}`;
      const cachedResult = cache.get(cacheKey);
      
      if (cachedResult) {
        return cachedResult;
      }

      const response = await axios.get(
        `${this.baseURL}/directions/v5/mapbox/driving/${coordinatesString}`,
        {
          params: {
            access_token: this.accessToken,
            geometries: 'geojson',
            overview: 'full',
            steps: true,
            language: 'es'
          }
        }
      );

      const route = response.data.routes[0];
      const result = {
        geometry: route.geometry,
        distance: route.distance,
        duration: route.duration,
        steps: route.legs[0]?.steps || []
      };

      cache.set(cacheKey, result);
      
      return result;
    } catch (error) {
      console.error('Error en directions:', error.message);
      throw new Error('Error al calcular la ruta');
    }
  }
}

module.exports = new MapboxService();