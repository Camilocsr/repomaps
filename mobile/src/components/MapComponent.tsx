import React, { useState, useRef } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import Mapbox from '@rnmapbox/maps';
import ApiService from '../services/ApiService';

// Configurar token de Mapbox
Mapbox.setAccessToken('tu_token_publico_aqui');

interface Marker {
  id: string;
  coordinate: [number, number];
  title: string;
}

interface RouteData {
  geometry: any;
  distance: number;
  duration: number;
}

const MapComponent: React.FC = () => {
  const [markers, setMarkers] = useState<Marker[]>([]);
  const [route, setRoute] = useState<RouteData | null>(null);
  const cameraRef = useRef<Mapbox.Camera>(null);

  const handleMapPress = async (feature: any) => {
    try {
      const coordinate = feature.geometry.coordinates;
      
      // Si ya hay 2 marcadores, limpiar todo
      if (markers.length >= 2) {
        setMarkers([]);
        setRoute(null);
      }

      // Obtener dirección del punto tocado
      const reverseResult = await ApiService.reverseGeocode({
        longitude: coordinate[0],
        latitude: coordinate[1]
      });

      const newMarker: Marker = {
        id: `marker_${Date.now()}`,
        coordinate: coordinate,
        title: reverseResult.address
      };

      const newMarkers = [...markers, newMarker];
      setMarkers(newMarkers);

      // Si hay 2 marcadores, calcular ruta
      if (newMarkers.length === 2) {
        try {
          const routeResult = await ApiService.getDirections(
            newMarkers[0].coordinate,
            newMarkers[1].coordinate
          );
          setRoute(routeResult);
          
          Alert.alert(
            'Ruta calculada',
            `Distancia: ${(routeResult.distance / 1000).toFixed(2)} km\nTiempo: ${Math.round(routeResult.duration / 60)} min`
          );
        } catch (error) {
          Alert.alert('Error', 'No se pudo calcular la ruta');
        }
      }
    } catch (error) {
      console.error('Error handling map press:', error);
      Alert.alert('Error', 'Error al procesar la ubicación');
    }
  };

  const centerOnBogota = () => {
    cameraRef.current?.setCamera({
      centerCoordinate: [-74.0817, 4.6097],
      zoomLevel: 12,
      animationDuration: 1000,
    });
  };

  return (
    <View style={styles.container}>
      <Mapbox.MapView
        style={styles.map}
        onPress={handleMapPress}
      >
        <Mapbox.Camera
          ref={cameraRef}
          zoomLevel={12}
          centerCoordinate={[-74.0817, 4.6097]}
          animationMode="flyTo"
        />

        {/* Ubicación del usuario */}
        <Mapbox.UserLocation visible={true} />

        {/* Marcadores */}
        {markers.map((marker, index) => (
          <Mapbox.PointAnnotation
            key={marker.id}
            id={marker.id}
            coordinate={marker.coordinate}
          >
            <View style={[
              styles.marker,
              { backgroundColor: index === 0 ? '#00ff00' : '#ff0000' }
            ]}>
              <View style={styles.markerInner} />
            </View>
            <Mapbox.Callout title={marker.title} />
          </Mapbox.PointAnnotation>
        ))}

        {/* Ruta */}
        {route && (
          <Mapbox.ShapeSource
            id="routeSource"
            shape={route.geometry}
          >
            <Mapbox.LineLayer
              id="routeLine"
              style={{
                lineColor: '#3887be',
                lineWidth: 5,
                lineOpacity: 0.8,
              }}
            />
          </Mapbox.ShapeSource>
        )}
      </Mapbox.MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  marker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  markerInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'white',
  },
});

export default MapComponent;