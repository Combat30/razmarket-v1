import { useState } from 'react';
import { Menu } from 'lucide-react';
import { useBluetooth } from '@/hooks/useBluetooth';
import { StatusBar } from '@/components/StatusBar';
import { AIStatusPanel } from '@/components/AIStatusPanel';
import { MandalaGallery } from '@/components/MandalaGallery';
import { ControlCenter } from '@/components/ControlCenter';
import { SecuritySettings } from '@/components/SecuritySettings';
import { BluetoothScanner } from '@/components/BluetoothScanner';
import { BagScreenPreview } from '@/components/BagScreenPreview';
import { MoodSelector } from '@/components/MoodSelector';
import { ScreenTextSender } from '@/components/ScreenTextSender';
import { DisplayEffects } from '@/components/DisplayEffects';
import { AntiTheftPanel } from '@/components/AntiTheftPanel';
import { MusicVisualizer } from '@/components/MusicVisualizer';
import { ScheduleDisplay } from '@/components/ScheduleDisplay';
import { AIInsights } from '@/components/AIInsights';

const Index = () => {
  const bt = useBluetooth();
  const [aiMode, setAiMode] = useState(true);

  return (
    <div className="min-h-screen bg-background text-foreground font-mono" dir="rtl">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <h1 className="font-display text-lg font-bold text-primary text-glow tracking-wider">
            SYNCED - הרכב חול
          </h1>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-4 space-y-6">
        <StatusBar />
        <BluetoothScanner 
          status={bt.status} 
          onScan={bt.scan} 
          onDisconnect={bt.disconnect} 
        />
        <div className="grid grid-cols-1 gap-6">
          <AIStatusPanel />
          <MandalaGallery />
          <ControlCenter />
          <SecuritySettings />
          <BagScreenPreview />
          <MoodSelector />
          <ScreenTextSender />
          <DisplayEffects />
          <AntiTheftPanel />
          <MusicVisualizer />
          <ScheduleDisplay />
          <AIInsights />
        </div>
      </main>
    </div>
  );
};

export default Index;
