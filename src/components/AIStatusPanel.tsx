import { Brain } from 'lucide-react';
import { useState, useEffect } from 'react';

interface AIStatusPanelProps {
  isConnected: boolean;
  aiMode: boolean;
}

const statusMessages = [
  'סורק סביבה...',
  'מזהה תנועה...',
  'מעבד נתונים...',
  'מנתח דפוסים...',
];

const detections = [
  'זוהה אדם (2 מטר)',
  'זוהה תנועה (5 מטר)',
  'סביבה שקטה',
  'זוהה קבוצה (3 מטר)',
];

const actions = [
  'מציג מנדלת אש',
  'מציג מנדלת מים',
  'מציג מנדלה קוסמית',
  'מחליף תצוגה',
];

export function AIStatusPanel({ isConnected, aiMode }: AIStatusPanelProps) {
  const [statusIdx, setStatusIdx] = useState(0);
  const [detectionIdx, setDetectionIdx] = useState(0);
  const [actionIdx, setActionIdx] = useState(0);

  useEffect(() => {
    if (!aiMode || !isConnected) return;
    const interval = setInterval(() => {
      setStatusIdx(i => (i + 1) % statusMessages.length);
      setDetectionIdx(i => (i + 1) % detections.length);
      setActionIdx(i => (i + 1) % actions.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [aiMode, isConnected]);

  return (
    <div className="border border-primary/40 rounded-lg p-4 space-y-1 glow-red">
      <div className="flex items-center gap-2 mb-2">
        <Brain className="w-5 h-5 text-primary" />
        <h3 className="font-display text-sm font-semibold text-foreground">סטטוס AI חי</h3>
        {aiMode && isConnected && (
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse-glow ml-auto" />
        )}
      </div>
      
      <p className="text-xs text-muted-foreground">
        סטטוס AI: {aiMode && isConnected ? statusMessages[statusIdx] : 'כבוי'}
      </p>
      <p className="text-xs text-muted-foreground">
        זיהוי אחרון: {aiMode && isConnected ? detections[detectionIdx] : '---'}
      </p>
      <p className="text-xs text-muted-foreground">
        פעולה: {aiMode && isConnected ? actions[actionIdx] : '---'}
      </p>
    </div>
  );
}
