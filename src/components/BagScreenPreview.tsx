import { useState, useEffect } from 'react';
import { Monitor, Maximize2 } from 'lucide-react';
import mandalaFire from '@/assets/mandala-fire.png';
import mandalaWater from '@/assets/mandala-water.png';
import mandalaCosmic from '@/assets/mandala-cosmic.png';
import mandalaNature from '@/assets/mandala-nature.png';

const mandalaMap: Record<string, string> = {
  fire: mandalaFire,
  water: mandalaWater,
  cosmic: mandalaCosmic,
  nature: mandalaNature,
};

interface BagScreenPreviewProps {
  isConnected: boolean;
  selectedMandala: string | null;
  brightness: number;
  displayText: string;
  effect: string;
  moodMode: string;
}

const moodColors: Record<string, string> = {
  calm: 'from-blue-900/40 to-purple-900/40',
  energy: 'from-red-900/40 to-orange-900/40',
  stealth: 'from-gray-900/80 to-black/80',
  party: 'from-pink-900/40 to-yellow-900/40',
  nature: 'from-green-900/40 to-teal-900/40',
};

export function BagScreenPreview({ isConnected, selectedMandala, brightness, displayText, effect, moodMode }: BagScreenPreviewProps) {
  const [rotation, setRotation] = useState(0);
  const [pulseScale, setPulseScale] = useState(1);

  useEffect(() => {
    if (!isConnected || effect === 'none') return;
    const interval = setInterval(() => {
      if (effect === 'rotate') setRotation(r => (r + 2) % 360);
      if (effect === 'pulse') setPulseScale(s => s === 1 ? 1.05 : 1);
      if (effect === 'breathe') setPulseScale(s => s === 1 ? 1.08 : 1);
    }, effect === 'rotate' ? 50 : 1000);
    return () => clearInterval(interval);
  }, [isConnected, effect]);

  const mandalaImg = selectedMandala?.startsWith('custom-') ? null : mandalaMap[selectedMandala || 'fire'];

  return (
    <div className="border border-primary/40 rounded-lg p-4 glow-red">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Monitor className="w-5 h-5 text-primary" />
          <h3 className="font-display text-sm font-semibold text-foreground">תצוגת מסך התיק</h3>
        </div>
        {isConnected && (
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-xs text-success">LIVE</span>
          </div>
        )}
      </div>

      {/* Screen simulation */}
      <div 
        className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 border-primary/30 bg-gradient-to-br ${moodColors[moodMode] || moodColors.calm}`}
        style={{ filter: `brightness(${brightness / 100})` }}
      >
        {!isConnected ? (
          <div className="absolute inset-0 flex items-center justify-center bg-muted/80">
            <div className="text-center space-y-2">
              <Monitor className="w-8 h-8 text-muted-foreground mx-auto" />
              <p className="text-xs text-muted-foreground">מסך לא מחובר</p>
            </div>
          </div>
        ) : (
          <>
            {/* Mandala display */}
            {mandalaImg && (
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src={mandalaImg}
                  alt="Mandala"
                  className="w-3/4 h-3/4 object-contain transition-all duration-500"
                  style={{
                    transform: `rotate(${rotation}deg) scale(${pulseScale})`,
                  }}
                />
              </div>
            )}

            {/* Text overlay */}
            {displayText && (
              <div className="absolute bottom-0 inset-x-0 bg-background/60 backdrop-blur-sm p-2">
                <p className="text-xs text-primary text-center font-display animate-pulse">{displayText}</p>
              </div>
            )}

            {/* Effect overlay */}
            {effect === 'party' && (
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10 animate-pulse" />
            )}

            {/* Scan line effect */}
            {moodMode === 'stealth' && (
              <div className="absolute inset-0 overflow-hidden">
                <div className="w-full h-px bg-primary/30 animate-scan-line" />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
