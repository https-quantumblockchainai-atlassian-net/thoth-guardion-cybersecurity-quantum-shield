import { motion } from 'framer-motion';
import { Location } from '@/types/portal';
import { Navigation, ChevronRight } from 'lucide-react';

interface DestinationSelectorProps {
  destinations: Location[];
  onSelect: (location: Location) => void;
  disabled?: boolean;
}

export default function DestinationSelector({ 
  destinations, 
  onSelect, 
  disabled = false 
}: DestinationSelectorProps) {
  return (
    <div className="bg-deep-space border-2 border-warning-amber p-6 rounded-lg">
      <div className="flex items-center gap-2 mb-4">
        <Navigation className="w-5 h-5 text-warning-amber animate-pulse-glow" />
        <h2 className="text-warning-amber text-lg font-bold tracking-wider">DESTINATION SELECTOR</h2>
      </div>
      
      <div className="space-y-2">
        {destinations.map((dest, index) => (
          <motion.button
            key={`${dest.city}-${index}`}
            onClick={() => !disabled && onSelect(dest)}
            disabled={disabled}
            className={`w-full bg-black/50 border border-warning-amber/30 p-4 rounded text-left
              transition-all duration-200 group
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-warning-amber hover:bg-warning-amber/10 cursor-pointer'}`}
            whileHover={!disabled ? { scale: 1.02, x: 5 } : {}}
            whileTap={!disabled ? { scale: 0.98 } : {}}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-bold text-lg group-hover:text-warning-amber transition-colors">
                  {dest.city}
                </div>
                <div className="text-gray-400 text-sm">{dest.country}</div>
                <div className="text-xs text-cyan-400 font-mono mt-1">
                  {dest.lat.toFixed(2)}°, {dest.lon.toFixed(2)}°
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 transition-all ${disabled ? 'text-gray-600' : 'text-warning-amber group-hover:translate-x-1'}`} />
            </div>
          </motion.button>
        ))}
      </div>
      
      {disabled && (
        <div className="mt-4 text-center text-red-500 text-sm font-mono animate-pulse">
          ⚠ TRANSPORT IN PROGRESS ⚠
        </div>
      )}
    </div>
  );
}
