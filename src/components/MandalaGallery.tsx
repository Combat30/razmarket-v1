import { Upload, Send } from 'lucide-react';
import { useState, useRef } from 'react';
import { toast } from 'sonner';

import mandalaFire from '@/assets/mandala-fire.png';
import mandalaWater from '@/assets/mandala-water.png';
import mandalaCosmic from '@/assets/mandala-cosmic.png';
import mandalaNature from '@/assets/mandala-nature.png';

interface Mandala {
  id: string;
  name: string;
  src: string;
}

interface MandalaGalleryProps {
  isConnected: boolean;
  selectedMandala: string | null;
  onSelect: (id: string) => void;
}

const defaultMandalas: Mandala[] = [
  { id: 'fire', name: 'אש', src: mandalaFire },
  { id: 'water', name: 'מים', src: mandalaWater },
  { id: 'cosmic', name: 'קוסמי', src: mandalaCosmic },
  { id: 'nature', name: 'טבע', src: mandalaNature },
];

export function MandalaGallery({ isConnected, selectedMandala, onSelect }: MandalaGalleryProps) {
  const [mandalas, setMandalas] = useState<Mandala[]>(defaultMandalas);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (ev) => {
      const newMandala: Mandala = {
        id: `custom-${Date.now()}`,
        name: file.name.split('.')[0],
        src: ev.target?.result as string,
      };
      setMandalas(prev => [...prev, newMandala]);
      toast.success('מנדלה הועלתה בהצלחה!');
    };
    reader.readAsDataURL(file);
  };

  const handleSend = (id: string) => {
    if (!isConnected) {
      toast.error('יש לחבר את התיק קודם');
      return;
    }
    onSelect(id);
    const mandala = mandalas.find(m => m.id === id);
    toast.success(`שולח "${mandala?.name}" לתיק...`);
  };

  return (
    <div className="border border-primary/40 rounded-lg p-4 glow-red">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display text-sm font-semibold text-foreground">גלריית מנדלות</h3>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 text-xs border border-primary/60 text-primary rounded-full px-3 py-1.5 hover:bg-primary/10 transition-colors"
        >
          <Upload className="w-3 h-3" />
          העלה מנדלה
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleUpload}
        />
      </div>

      <div className="grid grid-cols-4 gap-2">
        {mandalas.map((mandala) => (
          <button
            key={mandala.id}
            onClick={() => handleSend(mandala.id)}
            className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
              selectedMandala === mandala.id
                ? 'border-primary glow-red-strong scale-105'
                : 'border-border hover:border-primary/50'
            }`}
          >
            <img src={mandala.src} alt={mandala.name} className="w-full h-full object-cover" />
            {selectedMandala === mandala.id && (
              <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                <Send className="w-4 h-4 text-primary-foreground" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
