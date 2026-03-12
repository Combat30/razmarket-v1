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
  const [sensitivity, setSensitivity] = useState(7);
  const [autoSwitch, setAutoSwitch] = useState(false);
  const [selectedMandala, setSelectedMandala] = useState<string | null>('fire');
  const [moodMode, setMoodMode] = useState('calm');
  const [displayText, setDisplayText] = useState('');
  const [brightness, setBrightness] = useState(80);
  const [effect, setEffect] = useState('none');

  const isConnected = bt.status === 'connected';
  // פונקציה לסריקת AI עתידנית
  const handleAiScan = async () => {
    console.log("מתחיל סריקה...");
    // כאן נחבר את ה-API של Gemini בהמשך
      const handleAiScan = async () => {
    console.log("מתחיל סריקה...");
    // שינוי הסטטוס במסך (נשתמש במשתנה שקיים אצלך)
    setDisplayText?.("סורק מערכות GuardEye..."); 
    
    try {
      const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?AIzaSyD-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: "אתה בינה מלאכותית של תיק עתידני בשם SYNCED. תן דוח מצב קצר ועתידני (עד 15 מילים) על מערכות ההגנה והסוללה." }] }]
        })
      });
      const data = await response.json();
      const aiResponse = data.candidates[0].content.parts[0].text;
      setDisplayText?.(aiResponse); // זה יציג את התשובה על מסך התיק
    } catch (e) {
      setDisplayText?.("שגיאה בחיבור לליבת ה-AI");
    }
  };


  // פונקציה לשליטה במנעול (עבור ה-ESP32)
  const handleLockToggle = () => {
    const nextState = !bt.isConnected; // דוגמה לשימוש ב-Bluetooth הקיים שלך
    alert(nextState ? "מבקש נעילה מהתיק..." : "מבקש פתיחה מהתיק...");
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <h1 className="font-display text-lg font-bold text-primary text-glow tracking-wider">
            SYNCED - לוח בקרה
          </h1>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-md mx-auto px-4 py-4 space-y-4 pb-8">
        <BluetoothScanner
          status={bt.status}
          onScan={bt.scan}
          onDisconnect={bt.disconnect}
          error={bt.error}
        />

        <StatusBar
          status={bt.status}
          deviceName={bt.deviceName}
          batteryLevel={bt.batteryLevel}
          cpuTemp={bt.cpuTemp}
        />

        {/* Live bag screen preview */}
        <BagScreenPreview
          isConnected={isConnected}
          selectedMandala={selectedMandala}
          brightness={brightness}
          displayText={displayText}
          effect={effect}
          moodMode={moodMode}
        />

        {/* Mood modes */}
        <MoodSelector
          isConnected={isConnected}
          selectedMood={moodMode}
          onSelect={setMoodMode}
        />

        <AIStatusPanel isConnected={isConnected} aiMode={aiMode} />

        {/* AI Insights */}
        <AIInsights isConnected={isConnected} aiMode={aiMode} />

        <MandalaGallery
          isConnected={isConnected}
          selectedMandala={selectedMandala}
          onSelect={setSelectedMandala}
        />

        {/* Send text to screen */}
        <ScreenTextSender
          isConnected={isConnected}
          displayText={displayText}
          onSend={setDisplayText}
        />

        {/* Display effects & brightness */}
        <DisplayEffects
          isConnected={isConnected}
          brightness={brightness}
          onBrightnessChange={setBrightness}
          effect={effect}
          onEffectChange={setEffect}
        />

        {/* Music visualizer */}
        <MusicVisualizer isConnected={isConnected} />

        {/* Schedule */}
        <ScheduleDisplay isConnected={isConnected} />

        <ControlCenter
          aiMode={aiMode}
          onAiModeChange={setAiMode}
          sensitivity={sensitivity}
          onSensitivityChange={setSensitivity}
          autoSwitch={autoSwitch}
          onAutoSwitchChange={setAutoSwitch}
          isConnected={isConnected}        onAiScan={handleAiScan}
        onLockToggle={handleLockToggle}

        />

        {/* Anti-theft */}
        <AntiTheftPanel isConnected={isConnected} />

        <SecuritySettings isConnected={isConnected} />
      </main>
    </div>
  );
};

export default Index;
