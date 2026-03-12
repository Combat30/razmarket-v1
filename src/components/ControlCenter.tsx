import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';

interface ControlCenterProps {
  aiMode: boolean;
  onAiModeChange: (val: boolean) => void;
  sensitivity: number;
  onSensitivityChange: (val: number) => void;
  autoSwitch: boolean;
  onAutoSwitchChange: (val: boolean) => void;
  isConnected: boolean;
}

export function ControlCenter({
  aiMode, onAiModeChange,
  sensitivity, onSensitivityChange,
  autoSwitch, onAutoSwitchChange,
  isConnected,
}: ControlCenterProps) {
  return (
    <div className="border border-primary/40 rounded-lg p-4 space-y-4 glow-red">
      <h3 className="font-display text-sm font-semibold text-foreground">מרכז בקרה</h3>

      <div className="flex items-center justify-between">
        <span className="text-sm text-secondary-foreground">הפעל מצב AI</span>
        <Switch
          checked={aiMode}
          onCheckedChange={onAiModeChange}
          disabled={!isConnected}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-secondary-foreground">רגישות זיהוי</span>
          <Switch checked={aiMode} disabled />
        </div>
        <div className="flex items-center gap-3">
          <Slider
            value={[sensitivity]}
            onValueChange={([v]) => onSensitivityChange(v)}
            max={10}
            min={1}
            step={1}
            disabled={!isConnected || !aiMode}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground w-8 text-center">{sensitivity}/10</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-secondary-foreground">החלפה אוטומטית</span>
        <Switch
          checked={autoSwitch}
          onCheckedChange={onAutoSwitchChange}
          disabled={!isConnected}
        />
      </div>
    </div>
  );
}
