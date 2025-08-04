import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import MapComponent from './components/MapComponent';
import ApiService from './services/ApiService';

interface SearchResult {
  id: string;
  address: string;
  coordinates: [number, number];
}

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    try {
      const results = await ApiService.searchLocation(searchQuery);
      setSearchResults(results);
    } catch (error) {
      Alert.alert('Error', 'Error al buscar la ubicación');
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectResult = (result: SearchResult) => {
    setSearchQuery(result.address);
    setSearchResults([]);
    // Aquí podrías agregar lógica para centrar el mapa en la ubicación seleccionada
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header con búsqueda */}
      <View style={styles.header}>
        <Text style={styles.title}>Mapas App</Text>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar ubicación..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity
            style={styles.searchButton}
            onPress={handleSearch}
            disabled={isSearching}
          >
            <Text style={styles.searchButtonText}>
              {isSearching ? '...' : '🔍'}
            </Text>
          </TouchableOpacity>
          {searchQuery ? (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={clearSearch}
            >
              <Text style={styles.clearButtonText}>✕</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Resultados de búsqueda */}
      {searchResults.length > 0 && (
        <View style={styles.resultsContainer}>
          <FlatList
            data={searchResults}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.resultItem}
                onPress={() => handleSelectResult(item)}
              >
                <Text style={styles.resultText}>{item.address}</Text>
              </TouchableOpacity>
            )}
            style={styles.resultsList}
          />
        </View>
      )}

      {/* Mapa */}
      <View style={styles.mapContainer}>
        <MapComponent />
      </View>

      {/* Instrucciones */}
      <View style={styles.instructions}>
        <Text style={styles.instructionText}>
          • Toca el mapa para agregar marcadores
        </Text>
        <Text style={styles.instructionText}>
          • Segundo toque calcula la ruta
        </Text>
        <Text style={styles.instructionText}>
          • Tercer toque reinicia los marcadores
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#3887be',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#2c5282',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 8,
  },
  searchButtonText: {
    color: 'white',
    fontSize: 16,
  },
  clearButton: {
    backgroundColor: '#e53e3e',
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 4,
  },
  clearButtonText: {
    color: 'white',
    fontSize: 12,
  },
  resultsContainer: {
    backgroundColor: 'white',
    maxHeight: 200,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  resultsList: {
    paddingHorizontal: 16,
  },
  resultItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  resultText: {
    fontSize: 14,
    color: '#333',
  },
  mapContainer: {
    flex: 1,
  },
  instructions: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  instructionText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
});

export default App;