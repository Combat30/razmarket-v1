import { useState, useEffect } from 'react';
import { Music, Play, Pause } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

interface MusicVisualizerProps {
  isConnected: boolean;
}

export function MusicVisualizer({ isConnected }: MusicVisualizerProps) {
  const [active, setActive] = useState(false);
  const [bars, setBars] = useState<number[]>(Array(12).fill(0));

  useEffect(() => {
    if (!active || !isConnected) {
      setBars(Array(12).fill(0));
      return;
    }
    const interval = setInterval(() => {
      setBars(prev => prev.map(() => Math.random() * 100));
    }, 150);
    return () => clearInterval(interval);
  }, [active, isConnected]);

  return (
    <div className="border border-primary/40 rounded-lg p-4 glow-red">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Music className="w-5 h-5 text-primary" />
          <h3 className="font-display text-sm font-semibold text-foreground">ויזואלייזר מוזיקה</h3>
        </div>
        <Switch checked={active} onCheckedChange={setActive} disabled={!isConnected} />
      </div>

      <p className="text-xs text-muted-foreground mb-3">המסך מגיב לקצב המוזיקה בזמן אמת</p>

      {/* Visualizer bars */}
      <div className="flex items-end gap-1 h-16 bg-secondary rounded-lg p-2">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-sm transition-all duration-150"
            style={{
              height: `${Math.max(8, h)}%`,
              background: `linear-gradient(to top, hsl(var(--primary)), hsl(var(--primary) / 0.3))`,
              opacity: active && isConnected ? 1 : 0.2,
            }}
          />
        ))}
      </div>

      {active && isConnected && (
        <div className="flex items-center gap-2 mt-2">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs text-success">מאזין למיקרופון...</span>
        </div>
      )}
    </div>
  );
}
