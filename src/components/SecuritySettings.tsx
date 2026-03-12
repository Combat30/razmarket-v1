import { ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

interface SecuritySettingsProps {
  isConnected: boolean;
}

export function SecuritySettings({ isConnected }: SecuritySettingsProps) {
  const handleAction = (action: string) => {
    if (!isConnected) {
      toast.error('יש לחבר את התיק קודם');
      return;
    }
    toast.success(`${action} בוצע בהצלחה`);
  };

  const buttons = [
    { label: 'איפוס קוד התאמה', action: 'איפוס קוד' },
    { label: 'התראות רטט', action: 'עדכון התראות' },
    { label: 'שינוי סיסמה', action: 'שינוי סיסמה' },
    { label: 'ניקוי יומן זיהוי', action: 'ניקוי יומן' },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-primary" />
        <h3 className="font-display text-sm font-semibold text-foreground">הגדרות אבטחה</h3>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {buttons.map(({ label, action }) => (
          <button
            key={label}
            onClick={() => handleAction(action)}
            className="text-xs border border-primary/60 text-primary rounded-full px-3 py-2 hover:bg-primary/10 transition-colors disabled:opacity-40"
            disabled={!isConnected}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
