import { Location } from '@/types/portal';

export const DESTINATIONS: Location[] = [
  {
    city: 'San Francisco',
    country: 'USA',
    lat: 37.7749,
    lon: -122.4194,
  },
  {
    city: 'Paris',
    country: 'France',
    lat: 48.8566,
    lon: 2.3522,
  },
  {
    city: 'Tokyo',
    country: 'Japan',
    lat: 35.6762,
    lon: 139.6503,
  },
  {
    city: 'London',
    country: 'UK',
    lat: 51.5074,
    lon: -0.1278,
  },
  {
    city: 'Sydney',
    country: 'Australia',
    lat: -33.8688,
    lon: 151.2093,
  },
];

export const DIMENSIONAL_COORDS = ['Ψ-7', 'Ψ-8', 'Ψ-9', 'Ψ-10'];

export const XP_PER_JUMP = 150;
export const XP_PER_LEVEL = 1000;
export const TRANSPORT_DURATION = 5; // seconds
export const POWER_CONSUMPTION_PER_JUMP = 2.4; // GW
