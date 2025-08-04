// Servicio principal de mapas - versión compilable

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

interface MapConfig {
  apiBaseUrl: string;
  mapboxToken: string;
  defaultCenter: [number, number];
  defaultZoom: number;
}

class MapService {
  private config: MapConfig;

  constructor(config: MapConfig) {
    this.config = config;
  }

  async searchLocation(query: string): Promise<GeocodingResult[]> {
    try {
      const response = await fetch(`${this.config.apiBaseUrl}/api/geocoding?query=${encodeURIComponent(query)}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('Error searching location:', error);
      throw new Error('Error al buscar la ubicación');
    }
  }

  async reverseGeocode(coordinate: Coordinate): Promise<{ address: string; coordinates: [number, number] }> {
    try {
      const response = await fetch(
        `${this.config.apiBaseUrl}/api/reverse?lat=${coordinate.latitude}&lng=${coordinate.longitude}`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error in reverse geocode:', error);
      throw new Error('Error al obtener la dirección');
    }
  }

  async getDirections(origin: [number, number], destination: [number, number]): Promise<DirectionsResult> {
    try {
      const response = await fetch(`${this.config.apiBaseUrl}/api/directions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          coordinates: [origin, destination]
        })
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error getting directions:', error);
      throw new Error('Error al calcular la ruta');
    }
  }

  formatDistance(meters: number): string {
    if (meters < 1000) {
      return `${Math.round(meters)} m`;
    }
    return `${(meters / 1000).toFixed(2)} km`;
  }

  formatDuration(seconds: number): string {
    const minutes = Math.round(seconds / 60);
    if (minutes < 60) {
      return `${minutes} min`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}min`;
  }

  isValidCoordinate(coordinate: [number, number]): boolean {
    const [lng, lat] = coordinate;
    return (
      typeof lng === 'number' && 
      typeof lat === 'number' &&
      lng >= -180 && lng <= 180 &&
      lat >= -90 && lat <= 90
    );
  }
}

// Configuración por defecto para Bogotá
const defaultConfig: MapConfig = {
  apiBaseUrl: 'http://localhost:3000',
  mapboxToken: 'tu_token_publico_aqui',
  defaultCenter: [-74.0817, 4.6097], // Bogotá
  defaultZoom: 12
};

export { MapService, MapConfig, Coordinate, GeocodingResult, DirectionsResult };
export default new MapService(defaultConfig);