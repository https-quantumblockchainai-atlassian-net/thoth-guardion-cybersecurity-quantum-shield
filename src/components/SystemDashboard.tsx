import { motion } from 'framer-motion';
import { SystemStatus } from '@/types/portal';
import { Activity, Zap, Radio } from 'lucide-react';

interface SystemDashboardProps {
  status: SystemStatus;
}

export default function SystemDashboard({ status }: SystemDashboardProps) {
  const formatUptime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-deep-space border-2 border-cyber-cyan p-4 rounded-lg">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-cyber-cyan animate-pulse-glow" />
        <h2 className="text-cyber-cyan text-lg font-bold tracking-wider">SYSTEM STATUS</h2>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-black/50 p-3 rounded border border-cyber-cyan/30">
          <div className="text-xs text-gray-400 mb-1">UPTIME</div>
          <div className="text-matrix-green font-mono text-sm">{formatUptime(status.uptime)}</div>
        </div>
        
        <div className="bg-black/50 p-3 rounded border border-cyber-cyan/30">
          <div className="text-xs text-gray-400 mb-1">FLUX</div>
          <div className="text-warning-amber font-mono text-sm flex items-center gap-1">
            <Zap className="w-3 h-3" />
            {status.fluxPercentage.toFixed(1)}%
          </div>
        </div>
        
        <div className="bg-black/50 p-3 rounded border border-cyber-cyan/30">
          <div className="text-xs text-gray-400 mb-1">QUANTUM SYNC</div>
          <div className={`font-mono text-sm flex items-center gap-1 ${status.quantumSync ? 'text-matrix-green' : 'text-red-500'}`}>
            <Radio className="w-3 h-3" />
            {status.quantumSync ? 'ONLINE' : 'OFFLINE'}
          </div>
        </div>
        
        <div className="bg-black/50 p-3 rounded border border-cyber-cyan/30">
          <div className="text-xs text-gray-400 mb-1">DIMENSION</div>
          <div className="text-cyber-cyan font-mono text-sm">{status.dimensionalCoord}</div>
        </div>
      </div>
    </div>
  );
}
