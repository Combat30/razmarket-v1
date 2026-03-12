import { Bluetooth, Battery, Cpu, Wifi } from 'lucide-react';
import type { ConnectionStatus } from '@/hooks/useBluetooth';

interface StatusBarProps {
  status: ConnectionStatus;
  deviceName: string | null;
  batteryLevel: number;
  cpuTemp: number;
}

export function StatusBar({ status, deviceName, batteryLevel, cpuTemp }: StatusBarProps) {
  const isConnected = status === 'connected';
  
  return (
    <div className="bg-card rounded-lg p-3 space-y-2">
      <div className="flex items-center gap-2">
        <Bluetooth className={`w-4 h-4 ${isConnected ? 'text-primary' : 'text-muted-foreground'}`} />
        <span className="text-sm text-secondary-foreground">
          Bluetooth: {status === 'connected' ? 'מחובר' : status === 'scanning' ? 'סורק...' : status === 'connecting' ? 'מתחבר...' : 'מנותק'}
        </span>
        {isConnected && (
          <span className="text-xs text-success">✓</span>
        )}
      </div>
      
      {isConnected && (
        <>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Battery className="w-4 h-4 text-primary" />
              <span className="text-secondary-foreground">סוללת תיק</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-foreground font-medium">{batteryLevel}%</span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-1.5 h-3 rounded-sm ${i < Math.ceil(batteryLevel / 20) ? 'bg-primary' : 'bg-muted'}`}
                  />
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">טמפ׳ מעבד</span>
            </div>
            <span className="text-foreground">{cpuTemp}°C</span>
          </div>
        </>
      )}
    </div>
  );
}
