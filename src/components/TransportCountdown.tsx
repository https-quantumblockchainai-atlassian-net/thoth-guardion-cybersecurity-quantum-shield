import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Award } from 'lucide-react';
import { POWER_CONSUMPTION_PER_JUMP, XP_PER_JUMP } from '@/lib/constants';

interface TransportCountdownProps {
  countdown: number;
  isTransporting: boolean;
  destination: string;
  onComplete: () => void;
}

export default function TransportCountdown({ 
  countdown, 
  isTransporting, 
  destination,
  onComplete 
}: TransportCountdownProps) {
  return (
    <AnimatePresence>
      {isTransporting && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center"
        >
          <div className="bg-deep-space border-4 border-cyber-cyan p-8 rounded-lg max-w-md w-full mx-4 relative overflow-hidden">
            {/* Quantum particles effect */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-cyan-400 rounded-full"
                  initial={{ 
                    x: Math.random() * 400, 
                    y: Math.random() * 400,
                    opacity: 0 
                  }}
                  animate={{ 
                    x: Math.random() * 400, 
                    y: Math.random() * 400,
                    opacity: [0, 1, 0] 
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    delay: i * 0.1 
                  }}
                />
              ))}
            </div>

            <div className="text-center relative z-10">
              <motion.div
                className="text-cyber-cyan text-6xl font-bold mb-4 animate-pulse-glow"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                {countdown}
              </motion.div>

              <div className="text-white text-xl mb-6">
                QUANTUM ENTANGLEMENT IN PROGRESS
              </div>

              <div className="bg-black/50 p-4 rounded border border-cyber-cyan/30 mb-4">
                <div className="text-xs text-gray-400 mb-1">DESTINATION</div>
                <div className="text-matrix-green text-lg font-bold">{destination}</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/50 p-3 rounded border border-warning-amber/30">
                  <div className="flex items-center gap-2 justify-center mb-1">
                    <Zap className="w-4 h-4 text-warning-amber" />
                    <div className="text-xs text-gray-400">POWER</div>
                  </div>
                  <div className="text-warning-amber font-mono text-sm">
                    {POWER_CONSUMPTION_PER_JUMP} GW
                  </div>
                </div>

                <div className="bg-black/50 p-3 rounded border border-matrix-green/30">
                  <div className="flex items-center gap-2 justify-center mb-1">
                    <Award className="w-4 h-4 text-matrix-green" />
                    <div className="text-xs text-gray-400">XP REWARD</div>
                  </div>
                  <div className="text-matrix-green font-mono text-sm">
                    +{XP_PER_JUMP} XP
                  </div>
                </div>
              </div>

              <motion.div
                className="mt-6 text-cyan-400 text-sm font-mono"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ⟨Ψ|TRANSPORT|Ψ⟩
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
