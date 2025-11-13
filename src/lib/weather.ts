import { WeatherData } from '@/types/portal';

// Mock weather data since we don't have an API key
export const getMockWeather = (city: string): WeatherData => {
  const weatherOptions = [
    { temp: 22, description: 'Clear Sky', icon: '☀️', humidity: 45, windSpeed: 12 },
    { temp: 18, description: 'Partly Cloudy', icon: '⛅', humidity: 60, windSpeed: 15 },
    { temp: 15, description: 'Rainy', icon: '🌧️', humidity: 85, windSpeed: 20 },
    { temp: 25, description: 'Sunny', icon: '☀️', humidity: 40, windSpeed: 8 },
  ];
  
  // Use city name to deterministically select weather
  const index = city.length % weatherOptions.length;
  return weatherOptions[index];
};

export const getCurrentLocation = (): Promise<{ lat: number; lon: number }> => {
  return new Promise((resolve) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        () => {
          // Default to San Francisco if geolocation fails
          resolve({ lat: 37.7749, lon: -122.4194 });
        }
      );
    } else {
      resolve({ lat: 37.7749, lon: -122.4194 });
    }
  });
};

export const formatCoordinates = (lat: number, lon: number): string => {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lonDir = lon >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}°${latDir}, ${Math.abs(lon).toFixed(4)}°${lonDir}`;
};
