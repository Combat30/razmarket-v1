import { useState, useEffect } from 'react';
import { Shield, MapPin, Volume2, Vibrate, AlertTriangle } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

interface AntiTheftPanelProps {
  isConnected: boolean;
}

export function AntiTheftPanel({ isConnected }: AntiTheftPanelProps) {
  const [antiTheft, setAntiTheft] = useState(false);
  const [distanceAlert, setDistanceAlert] = useState(false);
  const [soundAlarm, setSoundAlarm] = useState(false);
  const [distance, setDistance] = useState(0);
  const [isAlert, setIsAlert] = useState(false);

  useEffect(() => {
    if (!isConnected || !antiTheft) {
      setDistance(0);
      setIsAlert(false);
      return;
    }
    // Simulate distance changes
    const interval = setInterval(() => {
      setDistance(d => {
        const newD = Math.max(0, d + (Math.random() > 0.5 ? 0.3 : -0.2));
        if (distanceAlert && newD > 5) {
          setIsAlert(true);
          toast.error('⚠️ התיק מתרחק! מרחק: ' + newD.toFixed(1) + ' מטר');
        } else {
          setIsAlert(false);
        }
        return newD;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [isConnected, antiTheft, distanceAlert]);

  const triggerAlarm = () => {
    if (!isConnected) return;
    toast.success('🔊 אזעקה הופעלה על התיק!');
  };

  return (
    <div className={`border rounded-lg p-4 transition-all ${isAlert ? 'border-destructive glow-red-strong animate-pulse' : 'border-primary/40 glow-red'}`}>
      <div className="flex items-center gap-2 mb-3">
        <Shield className={`w-5 h-5 ${isAlert ? 'text-destructive' : 'text-primary'}`} />
        <h3 className="font-display text-sm font-semibold text-foreground">נגד גניבה</h3>
        {isAlert && (
          <div className="flex items-center gap-1 mr-auto">
            <AlertTriangle className="w-4 h-4 text-destructive" />
            <span className="text-xs text-destructive font-bold">התראה!</span>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-secondary-foreground">הפעל מצב נגד גניבה</span>
          <Switch checked={antiTheft} onCheckedChange={setAntiTheft} disabled={!isConnected} />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-secondary-foreground">התראת ריחוק</span>
          <Switch checked={distanceAlert} onCheckedChange={setDistanceAlert} disabled={!isConnected || !antiTheft} />
        </div>

        {antiTheft && isConnected && (
          <div className="flex items-center justify-between bg-secondary rounded-lg p-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-xs text-muted-foreground">מרחק נוכחי</span>
            </div>
            <span className={`text-sm font-medium ${distance > 5 ? 'text-destructive' : 'text-foreground'}`}>
              {distance.toFixed(1)} מטר
            </span>
          </div>
        )}

        <div className="flex gap-2">
          <button
            onClick={triggerAlarm}
            disabled={!isConnected}
            className="flex-1 flex items-center justify-center gap-1.5 text-xs border border-destructive/60 text-destructive rounded-full px-3 py-2 hover:bg-destructive/10 transition-colors disabled:opacity-40"
          >
            <Volume2 className="w-3 h-3" />
            הפעל אזעקה
          </button>
          <button
            onClick={() => toast.success('📳 רטט הופעל על התיק')}
            disabled={!isConnected}
            className="flex-1 flex items-center justify-center gap-1.5 text-xs border border-warning/60 text-warning rounded-full px-3 py-2 hover:bg-warning/10 transition-colors disabled:opacity-40"
          >
            <Vibrate className="w-3 h-3" />
            רטט
          </button>
        </div>
      </div>
    </div>
  );
}
