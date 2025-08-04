"use strict";
// Servicio principal de mapas - versión compilable
Object.defineProperty(exports, "__esModule", { value: true });
exports.MapService = void 0;
class MapService {
    constructor(config) {
        this.config = config;
    }
    async searchLocation(query) {
        try {
            const response = await fetch(`${this.config.apiBaseUrl}/api/geocoding?query=${encodeURIComponent(query)}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            return data.results || [];
        }
        catch (error) {
            console.error('Error searching location:', error);
            throw new Error('Error al buscar la ubicación');
        }
    }
    async reverseGeocode(coordinate) {
        try {
            const response = await fetch(`${this.config.apiBaseUrl}/api/reverse?lat=${coordinate.latitude}&lng=${coordinate.longitude}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            return data;
        }
        catch (error) {
            console.error('Error in reverse geocode:', error);
            throw new Error('Error al obtener la dirección');
        }
    }
    async getDirections(origin, destination) {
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
        }
        catch (error) {
            console.error('Error getting directions:', error);
            throw new Error('Error al calcular la ruta');
        }
    }
    formatDistance(meters) {
        if (meters < 1000) {
            return `${Math.round(meters)} m`;
        }
        return `${(meters / 1000).toFixed(2)} km`;
    }
    formatDuration(seconds) {
        const minutes = Math.round(seconds / 60);
        if (minutes < 60) {
            return `${minutes} min`;
        }
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        return `${hours}h ${remainingMinutes}min`;
    }
    isValidCoordinate(coordinate) {
        const [lng, lat] = coordinate;
        return (typeof lng === 'number' &&
            typeof lat === 'number' &&
            lng >= -180 && lng <= 180 &&
            lat >= -90 && lat <= 90);
    }
}
exports.MapService = MapService;
// Configuración por defecto para Bogotá
const defaultConfig = {
    apiBaseUrl: 'http://localhost:3000',
    mapboxToken: 'tu_token_publico_aqui',
    defaultCenter: [-74.0817, 4.6097], // Bogotá
    defaultZoom: 12
};
exports.default = new MapService(defaultConfig);
