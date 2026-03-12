import { Bluetooth, Loader2, Search } from 'lucide-react';
import type { ConnectionStatus } from '@/hooks/useBluetooth';

interface BluetoothScannerProps {
  status: ConnectionStatus;
  onScan: () => void;
  onDisconnect: () => void;
}

export function BluetoothScanner({ status, onScan, onDisconnect, error }: BluetoothScannerProps & { error?: string | null }) {
  const isScanning = status === 'scanning';
  const isConnecting = status === 'connecting';
  const isConnected = status === 'connected';
  const isError = status === 'error';
  const isBusy = isScanning || isConnecting;

  if (isConnected) {
    return (
      <button
        onClick={onDisconnect}
        className="w-full flex items-center justify-center gap-2 bg-primary/10 border border-primary/40 text-primary rounded-lg py-3 hover:bg-primary/20 transition-colors"
      >
        <Bluetooth className="w-4 h-4" />
        <span className="text-sm font-medium">מחובר — לחץ לניתוק</span>
      </button>
    );
  }

  return (
    <div className="space-y-2">
      <button
        onClick={onScan}
        disabled={isBusy}
        className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-lg py-3 hover:bg-primary/90 transition-colors disabled:opacity-70 glow-red"
      >
        {isBusy ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Search className="w-4 h-4" />
        )}
        <span className="text-sm font-medium">
          {isScanning ? 'סורק התקנים...' : isConnecting ? 'מתחבר...' : 'חיפוש תיק חכם'}
        </span>
      </button>
      {isError && error && (
        <p className="text-xs text-destructive text-center">{error}</p>
      )}
    </div>
  );
}
