export interface Location {
  city: string;
  country: string;
  lat: number;
  lon: number;
  weather?: WeatherData;
}

export interface WeatherData {
  temp: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
}

export interface UserData {
  level: number;
  xp: number;
  totalJumps: number;
  history: TransportHistory[];
}

export interface TransportHistory {
  destination: string;
  timestamp: number;
  xpGained: number;
}

export interface SystemStatus {
  uptime: number;
  fluxPercentage: number;
  quantumSync: boolean;
  dimensionalCoord: string;
}
