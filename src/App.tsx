import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SystemDashboard from '@/components/SystemDashboard';
import LocationScanner from '@/components/LocationScanner';
import DestinationSelector from '@/components/DestinationSelector';
import TransportCountdown from '@/components/TransportCountdown';
import { Location, UserData, SystemStatus } from '@/types/portal';
import { DESTINATIONS, DIMENSIONAL_COORDS, TRANSPORT_DURATION } from '@/lib/constants';
import { loadUserData, addTransportToHistory, calculateLevelProgress } from '@/lib/storage';
import { getMockWeather, getCurrentLocation } from '@/lib/weather';
import { Sparkles, TrendingUp } from 'lucide-react';

function App() {
  const [currentLocation, setCurrentLocation] = useState<Location>(DESTINATIONS[0]);
  const [userData, setUserData] = useState<UserData>(loadUserData());
  const [systemStatus, setSystemStatus] = useState<SystemStatus>({
    uptime: 0,
    fluxPercentage: 87.3,
    quantumSync: true,
    dimensionalCoord: DIMENSIONAL_COORDS[0],
  });
  const [isTransporting, setIsTransporting] = useState(false);
  const [countdown, setCountdown] = useState(TRANSPORT_DURATION);
  const [selectedDestination, setSelectedDestination] = useState<Location | null>(null);
  const [showLevelUp, setShowLevelUp] = useState(false);

  // Initialize location
  useEffect(() => {
    const initLocation = async () => {
      const coords = await getCurrentLocation();
      const location = DESTINATIONS[0];
      setCurrentLocation({
        ...location,
        lat: coords.lat,
        lon: coords.lon,
        weather: getMockWeather(location.city),
      });
    };
    initLocation();
  }, []);

  // Update uptime
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStatus(prev => ({
        ...prev,
        uptime: prev.uptime + 1,
        fluxPercentage: 85 + Math.random() * 5,
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle transport countdown
  useEffect(() => {
    if (isTransporting && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (isTransporting && countdown === 0) {
      completeTransport();
    }
  }, [isTransporting, countdown]);

  const handleDestinationSelect = (destination: Location) => {
    setSelectedDestination(destination);
    setIsTransporting(true);
    setCountdown(TRANSPORT_DURATION);
  };

  const completeTransport = () => {
    if (!selectedDestination) return;

    const previousLevel = userData.level;
    const updatedUserData = addTransportToHistory(userData, selectedDestination.city);
    setUserData(updatedUserData);

    // Check for level up
    if (updatedUserData.level > previousLevel) {
      setShowLevelUp(true);
      setTimeout(() => setShowLevelUp(false), 3000);
    }

    // Update location
    setCurrentLocation({
      ...selectedDestination,
      weather: getMockWeather(selectedDestination.city),
    });

    // Cycle dimensional coordinates
    const currentIndex = DIMENSIONAL_COORDS.indexOf(systemStatus.dimensionalCoord);
    const nextIndex = (currentIndex + 1) % DIMENSIONAL_COORDS.length;
    setSystemStatus(prev => ({
      ...prev,
      dimensionalCoord: DIMENSIONAL_COORDS[nextIndex],
    }));

    setIsTransporting(false);
    setSelectedDestination(null);
  };

  const levelProgress = calculateLevelProgress(userData.xp);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0a0e27] p-4 md:p-8">
      {/* Header with user stats */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold text-cyber-cyan mb-2 tracking-wider">
              QUANTUM PORTAL
            </h1>
            <p className="text-gray-400 text-sm font-mono">
              ⟨Ψ|TELEPORTATION INTERFACE|Ψ⟩
            </p>
          </div>
          
          <div className="bg-deep-space border-2 border-matrix-green p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-matrix-green" />
              <div>
                <div className="text-xs text-gray-400">OPERATOR LEVEL</div>
                <div className="text-2xl font-bold text-matrix-green">{userData.level}</div>
              </div>
              <div className="ml-4">
                <div className="text-xs text-gray-400 mb-1">XP PROGRESS</div>
                <div className="w-32 h-2 bg-black/50 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-matrix-green to-cyan-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${levelProgress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <div className="text-xs text-cyan-400 mt-1 font-mono">
                  {userData.xp % 1000}/1000 XP
                </div>
              </div>
            </div>
          </div>
        </div>

        <SystemDashboard status={systemStatus} />
      </motion.div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <LocationScanner location={currentLocation} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <DestinationSelector
            destinations={DESTINATIONS}
            onSelect={handleDestinationSelect}
            disabled={isTransporting}
          />
        </motion.div>
      </div>

      {/* Transport stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 bg-deep-space border-2 border-cyan-400/30 p-4 rounded-lg"
      >
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-5 h-5 text-cyan-400" />
          <h3 className="text-cyan-400 font-bold tracking-wider">TRANSPORT STATISTICS</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-black/50 p-3 rounded border border-cyan-400/20">
            <div className="text-xs text-gray-400 mb-1">TOTAL JUMPS</div>
            <div className="text-cyan-400 font-mono text-xl">{userData.totalJumps}</div>
          </div>
          <div className="bg-black/50 p-3 rounded border border-cyan-400/20">
            <div className="text-xs text-gray-400 mb-1">TOTAL XP</div>
            <div className="text-matrix-green font-mono text-xl">{userData.xp}</div>
          </div>
          <div className="bg-black/50 p-3 rounded border border-cyan-400/20">
            <div className="text-xs text-gray-400 mb-1">CURRENT REALM</div>
            <div className="text-warning-amber font-mono text-sm">{currentLocation.city}</div>
          </div>
          <div className="bg-black/50 p-3 rounded border border-cyan-400/20">
            <div className="text-xs text-gray-400 mb-1">DIMENSION</div>
            <div className="text-cyber-cyan font-mono text-sm">{systemStatus.dimensionalCoord}</div>
          </div>
        </div>
      </motion.div>

      {/* Transport countdown overlay */}
      <TransportCountdown
        countdown={countdown}
        isTransporting={isTransporting}
        destination={selectedDestination?.city || ''}
        onComplete={completeTransport}
      />

      {/* Level up notification */}
      {showLevelUp && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: -50 }}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-matrix-green to-cyan-400 p-6 rounded-lg border-4 border-white shadow-2xl z-50"
        >
          <div className="text-center">
            <Sparkles className="w-12 h-12 text-white mx-auto mb-2 animate-pulse-glow" />
            <div className="text-2xl font-bold text-white mb-1">LEVEL UP!</div>
            <div className="text-white text-lg">Level {userData.level}</div>
          </div>
        </motion.div>
      )}

      {/* Footer */}
      <div className="mt-8 text-center text-gray-500 text-xs font-mono">
        <p>⚡ QUANTUM CORE v2.4.7 | DIMENSIONAL STABILITY: 99.8% ⚡</p>
        <p className="mt-1">codex.blueprintcrystal.v1 | Multi-Platform Integration Active</p>
      </div>
    </div>
  );
}

export default App;