import { motion } from 'framer-motion';
import { Location } from '@/types/portal';
import { MapPin, Cloud, Droplets, Wind, Clock } from 'lucide-react';
import { formatCoordinates } from '@/lib/weather';

interface LocationScannerProps {
  location: Location;
}

export default function LocationScanner({ location }: LocationScannerProps) {
  const currentTime = new Date().toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  });

  return (
    <div className="bg-deep-space border-2 border-matrix-green p-6 rounded-lg relative overflow-hidden">
      {/* Scanning line effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-matrix-green to-transparent opacity-50 animate-scan" />
      </div>
      
      <div className="flex items-center gap-2 mb-4">
        <MapPin className="w-5 h-5 text-matrix-green animate-pulse-glow" />
        <h2 className="text-matrix-green text-lg font-bold tracking-wider">LOCATION SCANNER</h2>
      </div>
      
      <div className="space-y-4">
        <div className="bg-black/50 p-4 rounded border border-matrix-green/30">
          <div className="text-xs text-gray-400 mb-2">CURRENT POSITION</div>
          <div className="text-2xl text-matrix-green font-bold mb-1">
            {location.city}
          </div>
          <div className="text-sm text-gray-300">{location.country}</div>
          <div className="text-xs text-cyan-400 mt-2 font-mono">
            {formatCoordinates(location.lat, location.lon)}
          </div>
        </div>
        
        {location.weather && (
          <div className="bg-black/50 p-4 rounded border border-matrix-green/30">
            <div className="text-xs text-gray-400 mb-3">ENVIRONMENTAL DATA</div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <Cloud className="w-4 h-4 text-cyan-400" />
                <div>
                  <div className="text-xs text-gray-400">Weather</div>
                  <div className="text-sm text-white">{location.weather.description}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-2xl">{location.weather.icon}</span>
                <div>
                  <div className="text-xs text-gray-400">Temp</div>
                  <div className="text-sm text-white">{location.weather.temp}°C</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-blue-400" />
                <div>
                  <div className="text-xs text-gray-400">Humidity</div>
                  <div className="text-sm text-white">{location.weather.humidity}%</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Wind className="w-4 h-4 text-gray-400" />
                <div>
                  <div className="text-xs text-gray-400">Wind</div>
                  <div className="text-sm text-white">{location.weather.windSpeed} km/h</div>
                </div>
              </div>
            </div>
            
            <div className="mt-3 pt-3 border-t border-matrix-green/20 flex items-center gap-2">
              <Clock className="w-4 h-4 text-warning-amber" />
              <div className="text-xs text-gray-400">LOCAL TIME</div>
              <div className="text-sm text-warning-amber font-mono ml-auto">{currentTime}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
