import axios, { AxiosInstance } from 'axios';

interface Coordinate {
  longitude: number;
  latitude: number;
}

interface GeocodingResult {
  id: string;
  address: string;
  coordinates: [number, number];
}

interface DirectionsResult {
  geometry: any;
  distance: number;
  duration: number;
  steps: any[];
}

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: 'http://localhost:3000/api',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async searchLocation(query: string): Promise<GeocodingResult[]> {
    try {
      const response = await this.api.get('/geocoding', {
        params: { query }
      });
      return response.data.results;
    } catch (error) {
      console.error('Error searching location:', error);
      throw new Error('Error al buscar la ubicación');
    }
  }

  async reverseGeocode(coordinate: Coordinate): Promise<{ address: string; coordinates: [number, number] }> {
    try {
      const response = await this.api.get('/reverse', {
        params: {
          lat: coordinate.latitude,
          lng: coordinate.longitude
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error in reverse geocode:', error);
      throw new Error('Error al obtener la dirección');
    }
  }

  async getDirections(origin: [number, number], destination: [number, number]): Promise<DirectionsResult> {
    try {
      const response = await this.api.post('/directions', {
        coordinates: [origin, destination]
      });
      return response.data;
    } catch (error) {
      console.error('Error getting directions:', error);
      throw new Error('Error al calcular la ruta');
    }
  }
}

export default new ApiService();