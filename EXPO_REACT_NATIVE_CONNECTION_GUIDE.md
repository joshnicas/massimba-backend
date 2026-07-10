# Expo React Native Connection Guide for Campus Buildings

This guide shows how to connect your Expo React Native frontend to the campus buildings stored in your PostgreSQL database through the NestJS backend.

## 1. Backend endpoint to use

Your backend already exposes a public endpoint for campus buildings:

- GET /buildings
- GET /buildings/:id
- GET /buildings/search?q=library

If the backend is running locally, the base URL is usually:

- Android emulator: http://10.0.2.2:3000
- iOS simulator: http://localhost:3000
- Real phone/device: http://YOUR_PC_IP:3000

## 2. Example response from the backend

The buildings endpoint returns a wrapped API response like this:

```json
{
  "success": true,
  "message": "Success",
  "data": {
    "items": [
      {
        "id": "8a2c...",
        "name": "Main Library",
        "description": "Campus Library",
        "latitude": -6.8861,
        "longitude": 39.1561,
        "image": null,
        "floor": 0,
        "categoryId": "...",
        "category": {
          "id": "...",
          "name": "General",
          "icon": "building"
        }
      }
    ],
    "meta": {
      "page": 1,
      "limit": 10,
      "totalItems": 4,
      "totalPages": 1
    }
  },
  "timestamp": "2026-07-08T02:32:43.000Z"
}
```

## 3. Map the API response to your frontend building model

Your frontend currently uses a shape like this:

```ts
export type CampusBuilding = {
  id: number | string;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
};
```

You can map the database values to that shape like this:

```ts
export async function fetchCampusBuildings(): Promise<CampusBuilding[]> {
  const baseUrl = process.env.EXPO_PUBLIC_API_URL ?? 'http://10.0.2.2:3000';

  const response = await fetch(`${baseUrl}/buildings?page=1&limit=50`);
  const json = await response.json();

  return (json?.data?.items ?? []).map((building: any) => ({
    id: building.id,
    name: building.name,
    description: building.description ?? 'No description available',
    latitude: Number(building.latitude),
    longitude: Number(building.longitude),
  }));
}
```

## 4. Example usage in Expo

```ts
import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';

type CampusBuilding = {
  id: string;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
};

export default function BuildingsScreen() {
  const [buildings, setBuildings] = useState<CampusBuilding[]>([]);

  useEffect(() => {
    const loadBuildings = async () => {
      const baseUrl = process.env.EXPO_PUBLIC_API_URL ?? 'http://10.0.2.2:3000';
      const response = await fetch(`${baseUrl}/buildings?page=1&limit=50`);
      const json = await response.json();

      const mapped = (json?.data?.items ?? []).map((building: any) => ({
        id: building.id,
        name: building.name,
        description: building.description ?? 'No description available',
        latitude: Number(building.latitude),
        longitude: Number(building.longitude),
      }));

      setBuildings(mapped);
    };

    loadBuildings();
  }, []);

  return (
    <View>
      {buildings.map((building) => (
        <View key={building.id} style={{ padding: 12 }}>
          <Text style={{ fontWeight: '700' }}>{building.name}</Text>
          <Text>{building.description}</Text>
        </View>
      ))}
    </View>
  );
}
```

## 5. Use it with a map

If you are using react-native-maps, your markers can be created directly from the backend data:

```ts
<MapView style={{ flex: 1 }}>
  {buildings.map((building) => (
    <Marker
      key={building.id}
      coordinate={{
        latitude: building.latitude,
        longitude: building.longitude,
      }}
      title={building.name}
      description={building.description}
    />
  ))}
</MapView>
```

## 6. Search for a specific building

You can also search from the frontend:

```ts
const response = await fetch(`${baseUrl}/buildings/search?q=library`);
const json = await response.json();
```

## 7. Environment setup in Expo

Create or update your Expo environment file with the backend URL:

```env
EXPO_PUBLIC_API_URL=http://10.0.2.2:3000
```

Use a different value depending on where your app runs:

- Android emulator: http://10.0.2.2:3000
- iOS simulator: http://localhost:3000
- Real device: http://YOUR_PC_IP:3000

## 8. Quick test

Run this in your terminal to confirm the backend is returning buildings:

```bash
curl http://localhost:3000/buildings?page=1&limit=10
```

## 9. Notes

- The backend returns buildings from the database, so your Expo app no longer needs hard-coded building data.
- If you later add images, they will be served from the backend uploads path.
- For web builds, make sure your backend CORS settings allow your frontend origin.
