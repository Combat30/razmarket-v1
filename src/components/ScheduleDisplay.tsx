import { useState } from 'react';
import { Clock, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface ScheduleItem {
  id: string;
  time: string;
  mandala: string;
  mood: string;
}

interface ScheduleDisplayProps {
  isConnected: boolean;
}

const mandalaNames: Record<string, string> = {
  fire: 'אש 🔥',
  water: 'מים 💧',
  cosmic: 'קוסמי ✨',
  nature: 'טבע 🌿',
};

export function ScheduleDisplay({ isConnected }: ScheduleDisplayProps) {
  const [schedules, setSchedules] = useState<ScheduleItem[]>([
    { id: '1', time: '08:00', mandala: 'nature', mood: 'calm' },
    { id: '2', time: '12:00', mandala: 'fire', mood: 'energy' },
    { id: '3', time: '20:00', mandala: 'cosmic', mood: 'calm' },
  ]);

  const removeSchedule = (id: string) => {
    setSchedules(s => s.filter(i => i.id !== id));
    toast.success('תזמון הוסר');
  };

  const addSchedule = () => {
    const newItem: ScheduleItem = {
      id: Date.now().toString(),
      time: '15:00',
      mandala: 'water',
      mood: 'calm',
    };
    setSchedules(s => [...s, newItem]);
    toast.success('תזמון חדש נוסף');
  };

  return (
    <div className="border border-primary/40 rounded-lg p-4 glow-red">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          <h3 className="font-display text-sm font-semibold text-foreground">תזמון תצוגה</h3>
        </div>
        <button
          onClick={addSchedule}
          disabled={!isConnected}
          className="flex items-center gap-1 text-xs border border-primary/60 text-primary rounded-full px-2.5 py-1 hover:bg-primary/10 transition-colors disabled:opacity-40"
        >
          <Plus className="w-3 h-3" />
          הוסף
        </button>
      </div>

      <div className="space-y-2">
        {schedules.map((item) => (
          <div key={item.id} className="flex items-center justify-between bg-secondary rounded-lg px-3 py-2">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-primary font-display">{item.time}</span>
              <span className="text-xs text-muted-foreground">{mandalaNames[item.mandala] || item.mandala}</span>
            </div>
            <button
              onClick={() => removeSchedule(item.id)}
              className="text-muted-foreground hover:text-destructive transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
