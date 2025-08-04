// Versión simplificada del servicio API sin dependencias externas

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
  private baseURL: string = 'http://localhost:3000/api';

  async searchLocation(query: string): Promise<GeocodingResult[]> {
    try {
      const response = await fetch(`${this.baseURL}/geocoding?query=${encodeURIComponent(query)}`);
      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error('Error searching location:', error);
      throw new Error('Error al buscar la ubicación');
    }
  }

  async reverseGeocode(coordinate: Coordinate): Promise<{ address: string; coordinates: [number, number] }> {
    try {
      const response = await fetch(
        `${this.baseURL}/reverse?lat=${coordinate.latitude}&lng=${coordinate.longitude}`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error in reverse geocode:', error);
      throw new Error('Error al obtener la dirección');
    }
  }

  async getDirections(origin: [number, number], destination: [number, number]): Promise<DirectionsResult> {
    try {
      const response = await fetch(`${this.baseURL}/directions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          coordinates: [origin, destination]
        })
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error getting directions:', error);
      throw new Error('Error al calcular la ruta');
    }
  }
}

export default new ApiService();