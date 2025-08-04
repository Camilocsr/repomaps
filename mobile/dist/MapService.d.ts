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
declare class MapService {
    private config;
    constructor(config: MapConfig);
    searchLocation(query: string): Promise<GeocodingResult[]>;
    reverseGeocode(coordinate: Coordinate): Promise<{
        address: string;
        coordinates: [number, number];
    }>;
    getDirections(origin: [number, number], destination: [number, number]): Promise<DirectionsResult>;
    formatDistance(meters: number): string;
    formatDuration(seconds: number): string;
    isValidCoordinate(coordinate: [number, number]): boolean;
}
export { MapService, MapConfig, Coordinate, GeocodingResult, DirectionsResult };
declare const _default: MapService;
export default _default;
