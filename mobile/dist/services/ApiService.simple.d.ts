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
declare class ApiService {
    private baseURL;
    searchLocation(query: string): Promise<GeocodingResult[]>;
    reverseGeocode(coordinate: Coordinate): Promise<{
        address: string;
        coordinates: [number, number];
    }>;
    getDirections(origin: [number, number], destination: [number, number]): Promise<DirectionsResult>;
}
declare const _default: ApiService;
export default _default;
