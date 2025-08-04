# Mapas App - React Native + Node.js + Mapbox

Aplicación básica de mapas usando React Native para el frontend y Node.js para el backend, integrada con la API de Mapbox.

## Estructura del Proyecto

```
mapas-app/
├── backend/
│   ├── src/
│   │   ├── app.js          # Servidor Express principal
│   │   ├── mapbox.service.js # Servicio para APIs de Mapbox
│   │   └── maps.controller.js # Controladores de API
│   ├── package.json
│   └── .env                # Variables de entorno del backend
├── mobile/
│   ├── src/
│   │   ├── components/
│   │   │   └── MapComponent.tsx # Componente principal del mapa
│   │   ├── services/
│   │   │   └── ApiService.ts    # Servicio para llamadas API
│   │   └── App.tsx             # Aplicación principal
│   ├── package.json
│   ├── index.js
│   └── .env                    # Variables de entorno del mobile
└── README.md
```

## Configuración Inicial

### 1. Tokens de Mapbox

Necesitas crear una cuenta en [Mapbox](https://www.mapbox.com/) y obtener:

- **Token Secreto (sk.*)**: Para el backend
- **Token Público (pk.*)**: Para React Native

### 2. Backend Setup

```bash
cd backend

# Instalar dependencias (ya instaladas)
npm install

# Configurar variables de entorno
# Editar el archivo .env y agregar tu token secreto:
# MAPBOX_ACCESS_TOKEN=sk.tu_token_secreto_aqui

# Ejecutar servidor
npm run dev
```

El servidor estará disponible en: `http://localhost:3000`

### 3. Mobile Setup

```bash
cd mobile

# Instalar dependencias de React Native
npm install react react-native @rnmapbox/maps axios

# Configurar variables de entorno
# Editar el archivo .env y agregar tu token público:
# MAPBOX_PUBLIC_TOKEN=pk.tu_token_publico_aqui

# También actualizar el token en src/components/MapComponent.tsx
```

### 4. Configuración Android (Opcional)

Para Android, necesitas agregar configuración adicional:

**android/build.gradle:**
```gradle
allprojects {
    repositories {
        // ... otros repositorios
        maven {
            url 'https://api.mapbox.com/downloads/v2/releases/maven'
            authentication {
                basic(BasicAuthentication)
            }
            credentials {
                username = "mapbox"
                password = project.properties['MAPBOX_DOWNLOADS_TOKEN'] ?: ""
            }
        }
    }
}
```

**gradle.properties:**
```
MAPBOX_DOWNLOADS_TOKEN=tu_token_de_descarga
```

## APIs Disponibles

### Backend Endpoints

1. **Geocoding** - Buscar lugares por texto
   ```
   GET /api/geocoding?query=bogota
   ```

2. **Reverse Geocoding** - Obtener dirección de coordenadas
   ```
   GET /api/reverse?lat=4.6097&lng=-74.0817
   ```

3. **Directions** - Calcular rutas
   ```
   POST /api/directions
   Body: {
     "coordinates": [[-74.0817, 4.6097], [-74.0500, 4.6200]]
   }
   ```

4. **Health Check**
   ```
   GET /health
   ```

## Funcionalidades Implementadas

### Backend
- ✅ Servidor Express con CORS y Helmet
- ✅ Integración con APIs de Mapbox (Geocoding, Directions)
- ✅ Cache en memoria con node-cache (5 minutos TTL)
- ✅ Manejo de errores centralizado
- ✅ Variables de entorno para configuración

### React Native
- ✅ Componente de mapa básico con @rnmapbox/maps
- ✅ Marcadores interactivos (verde para origen, rojo para destino)
- ✅ Cálculo y visualización de rutas
- ✅ Búsqueda de lugares con autocomplete
- ✅ Reverse geocoding al tocar el mapa
- ✅ Ubicación del usuario
- ✅ Interfaz de usuario intuitiva

## Cómo Usar la App

1. **Iniciar el backend:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Configurar tokens:**
   - Editar `backend/.env` con tu token secreto de Mapbox
   - Editar `mobile/src/components/MapComponent.tsx` línea 7 con tu token público

3. **Usar la aplicación:**
   - Buscar lugares usando la barra de búsqueda
   - Tocar el mapa para agregar marcadores
   - El primer toque crea el origen (verde)
   - El segundo toque crea el destino (rojo) y calcula la ruta
   - El tercer toque reinicia los marcadores

## Limitaciones Actuales

- La instalación completa de React Native requiere Android Studio/Xcode
- Los tokens están hardcodeados (en producción usar variables de entorno)
- No hay persistencia de datos
- UI básica sin estilos avanzados

## Próximos Pasos

1. Configurar entorno completo de React Native
2. Implementar navegación turn-by-turn
3. Agregar búsqueda por categorías
4. Implementar favoritos y historial
5. Mejorar UI/UX
6. Agregar tests unitarios
7. Configurar CI/CD

## Troubleshooting

**Error: "Token no válido"**
- Verificar que los tokens de Mapbox estén correctos
- Verificar que el token público esté configurado en React Native
- Verificar que el token secreto esté en el backend

**Error: "Cannot connect to server"**
- Verificar que el backend esté corriendo en puerto 3000
- Verificar la URL en ApiService.ts

**Mapa no se muestra:**
- Verificar configuración de @rnmapbox/maps
- Verificar permisos de ubicación
- Verificar que WebGL esté habilitado