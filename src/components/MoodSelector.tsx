import { Sparkles, Leaf, Zap, Eye, PartyPopper } from 'lucide-react';
import { toast } from 'sonner';

interface MoodSelectorProps {
  isConnected: boolean;
  selectedMood: string;
  onSelect: (mood: string) => void;
}

const moods = [
  { id: 'calm', name: 'רגוע', icon: Sparkles, description: 'צבעים רכים, מעברים איטיים' },
  { id: 'energy', name: 'אנרגיה', icon: Zap, description: 'אדומים ותנועה מהירה' },
  { id: 'stealth', name: 'סמוי', icon: Eye, description: 'מצב חשאי, תצוגה מינימלית' },
  { id: 'party', name: 'מסיבה', icon: PartyPopper, description: 'צבעים דינמיים ואפקטים' },
  { id: 'nature', name: 'טבע', icon: Leaf, description: 'ירוקים ושלווה' },
];

export function MoodSelector({ isConnected, selectedMood, onSelect }: MoodSelectorProps) {
  const handleSelect = (id: string) => {
    if (!isConnected) {
      toast.error('יש לחבר את התיק קודם');
      return;
    }
    onSelect(id);
    const mood = moods.find(m => m.id === id);
    toast.success(`מצב "${mood?.name}" הופעל`);
  };

  return (
    <div className="border border-primary/40 rounded-lg p-4 glow-red">
      <h3 className="font-display text-sm font-semibold text-foreground mb-3">מצבי תצוגה</h3>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {moods.map(({ id, name, icon: Icon }) => (
          <button
            key={id}
            onClick={() => handleSelect(id)}
            disabled={!isConnected}
            className={`flex flex-col items-center gap-1.5 min-w-[60px] p-2 rounded-lg border transition-all ${
              selectedMood === id
                ? 'border-primary bg-primary/20 glow-red-strong'
                : 'border-border hover:border-primary/50'
            } disabled:opacity-40`}
          >
            <Icon className={`w-5 h-5 ${selectedMood === id ? 'text-primary' : 'text-muted-foreground'}`} />
            <span className="text-[10px] text-foreground">{name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
