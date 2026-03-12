import { useState, useEffect } from 'react';
import { Brain, TrendingUp, Users, Clock, Sparkles } from 'lucide-react';

interface AIInsightsProps {
  isConnected: boolean;
  aiMode: boolean;
}

interface Insight {
  icon: typeof Brain;
  text: string;
  value: string;
  trend: 'up' | 'down' | 'neutral';
}

export function AIInsights({ isConnected, aiMode }: AIInsightsProps) {
  const [insights, setInsights] = useState<Insight[]>([
    { icon: Users, text: 'אנשים שהסתכלו', value: '0', trend: 'neutral' },
    { icon: TrendingUp, text: 'ציון משיכת תשומת לב', value: '0%', trend: 'neutral' },
    { icon: Clock, text: 'זמן תצוגה ממוצע', value: '0 שנ׳', trend: 'neutral' },
    { icon: Sparkles, text: 'המנדלה הפופולרית', value: '---', trend: 'neutral' },
  ]);

  useEffect(() => {
    if (!isConnected || !aiMode) return;
    const interval = setInterval(() => {
      setInsights([
        { icon: Users, text: 'אנשים שהסתכלו', value: `${Math.floor(Math.random() * 15 + 3)}`, trend: Math.random() > 0.5 ? 'up' : 'down' },
        { icon: TrendingUp, text: 'ציון משיכת תשומת לב', value: `${Math.floor(Math.random() * 40 + 60)}%`, trend: 'up' },
        { icon: Clock, text: 'זמן תצוגה ממוצע', value: `${(Math.random() * 3 + 1).toFixed(1)} שנ׳`, trend: 'neutral' },
        { icon: Sparkles, text: 'המנדלה הפופולרית', value: ['אש 🔥', 'מים 💧', 'קוסמי ✨', 'טבע 🌿'][Math.floor(Math.random() * 4)], trend: 'up' },
      ]);
    }, 5000);
    return () => clearInterval(interval);
  }, [isConnected, aiMode]);

  return (
    <div className="border border-primary/40 rounded-lg p-4 glow-red">
      <div className="flex items-center gap-2 mb-3">
        <Brain className="w-5 h-5 text-primary" />
        <h3 className="font-display text-sm font-semibold text-foreground">תובנות AI</h3>
        {isConnected && aiMode && (
          <div className="flex items-center gap-1 mr-auto">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
            <span className="text-[10px] text-primary">פעיל</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2">
        {insights.map(({ icon: Icon, text, value, trend }, i) => (
          <div key={i} className="bg-secondary rounded-lg p-2.5 space-y-1">
            <div className="flex items-center gap-1.5">
              <Icon className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] text-muted-foreground">{text}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-sm font-medium text-foreground">{value}</span>
              {trend === 'up' && <TrendingUp className="w-3 h-3 text-success" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
