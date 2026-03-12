import { useState } from 'react';
import { Type, Send, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface ScreenTextSenderProps {
  isConnected: boolean;
  displayText: string;
  onSend: (text: string) => void;
}

const quickTexts = ['שלום 👋', 'אל תיגע!', 'SYNCED ✨', 'VIP 🔥', 'שלי ❤️'];

export function ScreenTextSender({ isConnected, displayText, onSend }: ScreenTextSenderProps) {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!isConnected) {
      toast.error('יש לחבר את התיק קודם');
      return;
    }
    if (!text.trim()) return;
    onSend(text.trim());
    toast.success('טקסט נשלח למסך התיק');
    setText('');
  };

  return (
    <div className="border border-primary/40 rounded-lg p-4 glow-red">
      <div className="flex items-center gap-2 mb-3">
        <Type className="w-5 h-5 text-primary" />
        <h3 className="font-display text-sm font-semibold text-foreground">שלח טקסט למסך</h3>
      </div>

      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="הקלד הודעה..."
          disabled={!isConnected}
          className="flex-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-40"
          dir="rtl"
        />
        <button
          onClick={handleSend}
          disabled={!isConnected || !text.trim()}
          className="bg-primary text-primary-foreground rounded-lg px-3 py-2 hover:bg-primary/90 transition-colors disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
        </button>
        {displayText && (
          <button
            onClick={() => onSend('')}
            className="border border-border text-muted-foreground rounded-lg px-3 py-2 hover:text-destructive hover:border-destructive transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Quick texts */}
      <div className="flex flex-wrap gap-1.5">
        {quickTexts.map((qt) => (
          <button
            key={qt}
            onClick={() => { onSend(qt); toast.success('טקסט מהיר נשלח'); }}
            disabled={!isConnected}
            className="text-[10px] border border-primary/40 text-primary rounded-full px-2.5 py-1 hover:bg-primary/10 transition-colors disabled:opacity-40"
          >
            {qt}
          </button>
        ))}
      </div>
    </div>
  );
}
