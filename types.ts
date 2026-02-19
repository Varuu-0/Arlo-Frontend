export enum CameraStatus {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE',
  RECORDING = 'RECORDING',
  UPDATING = 'UPDATING',
}

export interface Camera {
  id: string;
  name: string;
  model: string;
  status: CameraStatus;
  batteryLevel: number; // 0-100
  isCharging: boolean;
  signalStrength: number; // 0-4
  lastActivity: string; // ISO date string
  thumbnailUrl: string;
}

export interface Clip {
  id: string;
  cameraId: string;
  cameraName: string;
  timestamp: string; // ISO date string
  durationSeconds: number;
  sizeBytes: number;
  source: 'cloud' | 'fallback_stream';
  thumbnailUrl: string;
  videoUrl: string;
  isLocked: boolean; // Protected from deletion
}

export interface StorageStats {
  total: number; // Bytes
  used: number; // Bytes
  free: number; // Bytes
  breakdown: {
    clips: number;
    system: number;
    other: number;
  };
}

export interface SystemEvent {
  id: string;
  type: 'motion' | 'system' | 'error';
  message: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'error';
}

export type ViewState = 'dashboard' | 'cameras' | 'library' | 'settings';