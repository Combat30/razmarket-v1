import { Sun, RotateCw, Waves, Zap } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

interface DisplayEffectsProps {
  isConnected: boolean;
  brightness: number;
  onBrightnessChange: (val: number) => void;
  effect: string;
  onEffectChange: (effect: string) => void;
}

const effects = [
  { id: 'none', name: 'ללא', icon: Zap },
  { id: 'rotate', name: 'סיבוב', icon: RotateCw },
  { id: 'pulse', name: 'פולס', icon: Waves },
  { id: 'breathe', name: 'נשימה', icon: Waves },
];

export function DisplayEffects({ isConnected, brightness, onBrightnessChange, effect, onEffectChange }: DisplayEffectsProps) {
  return (
    <div className="border border-primary/40 rounded-lg p-4 glow-red">
      <h3 className="font-display text-sm font-semibold text-foreground mb-3">אפקטי תצוגה</h3>

      {/* Brightness */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sun className="w-4 h-4 text-primary" />
            <span className="text-sm text-secondary-foreground">בהירות מסך</span>
          </div>
          <span className="text-xs text-muted-foreground">{brightness}%</span>
        </div>
        <Slider
          value={[brightness]}
          onValueChange={([v]) => onBrightnessChange(v)}
          max={100}
          min={10}
          step={5}
          disabled={!isConnected}
          className="flex-1"
        />
      </div>

      {/* Effects */}
      <div className="grid grid-cols-4 gap-2">
        {effects.map(({ id, name, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onEffectChange(id)}
            disabled={!isConnected}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg border transition-all ${
              effect === id
                ? 'border-primary bg-primary/20'
                : 'border-border hover:border-primary/50'
            } disabled:opacity-40`}
          >
            <Icon className={`w-4 h-4 ${effect === id ? 'text-primary' : 'text-muted-foreground'} ${id === 'rotate' && effect === id ? 'animate-spin' : ''}`} />
            <span className="text-[10px] text-foreground">{name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
