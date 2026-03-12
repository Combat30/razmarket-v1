import { useState, useCallback, useRef } from 'react';

export type ConnectionStatus = 'disconnected' | 'scanning' | 'connecting' | 'connected' | 'error';

interface BluetoothState {
  status: ConnectionStatus;
  deviceName: string | null;
  batteryLevel: number;
  cpuTemp: number;
  error: string | null;
}

export function useBluetooth() {
  const [state, setState] = useState<BluetoothState>({
    status: 'disconnected',
    deviceName: null,
    batteryLevel: 0,
    cpuTemp: 0,
    error: null,
  });

  const deviceRef = useRef<any>(null);
  const serverRef = useRef<any>(null);

  const scan = useCallback(async () => {
    // Check if Web Bluetooth is available
    if (!(navigator as any).bluetooth) {
      setState(s => ({
        ...s,
        status: 'error',
        error: 'הדפדפן לא תומך ב-Bluetooth. נסה Chrome או Edge.',
      }));
      return;
    }

    try {
      setState(s => ({ ...s, status: 'scanning', error: null }));

      // Request a Bluetooth device - the browser handles pairing UI including the PIN code
      const device = await (navigator as any).bluetooth.requestDevice({
        // Accept all devices, or filter by name/service if known
        acceptAllDevices: true,
        optionalServices: ['battery_service', 'device_information'],
      });

      if (!device) {
        setState(s => ({ ...s, status: 'disconnected' }));
        return;
      }

      deviceRef.current = device;

      // Listen for disconnection
      device.addEventListener('gattserverdisconnected', () => {
        setState({
          status: 'disconnected',
          deviceName: null,
          batteryLevel: 0,
          cpuTemp: 0,
          error: null,
        });
        serverRef.current = null;
      });

      setState(s => ({ ...s, status: 'connecting', deviceName: device.name || 'התקן לא ידוע' }));

      // Connect to GATT server
      const server = await device.gatt!.connect();
      serverRef.current = server;

      // Try to read battery level if available
      let batteryLevel = 100;
      try {
        const batteryService = await server.getPrimaryService('battery_service');
        const batteryChar = await batteryService.getCharacteristic('battery_level');
        const batteryValue = await batteryChar.readValue();
        batteryLevel = batteryValue.getUint8(0);
      } catch {
        // Battery service not available, use default
        batteryLevel = 85;
      }

      setState({
        status: 'connected',
        deviceName: device.name || 'התקן לא ידוע',
        batteryLevel,
        cpuTemp: 42,
        error: null,
      });
    } catch (err: any) {
      // User cancelled the picker or connection failed
      if (err.name === 'NotFoundError' || err.message?.includes('cancelled')) {
        setState(s => ({ ...s, status: 'disconnected', error: null }));
      } else {
        setState(s => ({
          ...s,
          status: 'error',
          error: err.message || 'שגיאת חיבור',
        }));
      }
    }
  }, []);

  const disconnect = useCallback(() => {
    if (serverRef.current?.connected) {
      serverRef.current.disconnect();
    }
    deviceRef.current = null;
    serverRef.current = null;
    setState({
      status: 'disconnected',
      deviceName: null,
      batteryLevel: 0,
      cpuTemp: 0,
      error: null,
    });
  }, []);

  return { ...state, scan, disconnect };
}
