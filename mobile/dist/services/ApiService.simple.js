"use strict";
// Versión simplificada del servicio API sin dependencias externas
Object.defineProperty(exports, "__esModule", { value: true });
class ApiService {
    constructor() {
        this.baseURL = 'http://localhost:3000/api';
    }
    async searchLocation(query) {
        try {
            const response = await fetch(`${this.baseURL}/geocoding?query=${encodeURIComponent(query)}`);
            const data = await response.json();
            return data.results;
        }
        catch (error) {
            console.error('Error searching location:', error);
            throw new Error('Error al buscar la ubicación');
        }
    }
    async reverseGeocode(coordinate) {
        try {
            const response = await fetch(`${this.baseURL}/reverse?lat=${coordinate.latitude}&lng=${coordinate.longitude}`);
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
        }
        catch (error) {
            console.error('Error getting directions:', error);
            throw new Error('Error al calcular la ruta');
        }
    }
}
exports.default = new ApiService();
