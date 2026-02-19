import { Camera, CameraStatus, Clip, StorageStats, SystemEvent } from '../types';
import { SAMPLE_VIDEO_URL } from '../constants';

const generateCameras = (): Camera[] => [
  {
    id: 'cam_01',
    name: 'Front Porch',
    model: 'Arlo Pro 4',
    status: CameraStatus.ONLINE,
    batteryLevel: 84,
    isCharging: false,
    signalStrength: 3,
    lastActivity: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    thumbnailUrl: 'https://picsum.photos/400/225?random=1',
  },
  {
    id: 'cam_02',
    name: 'Backyard',
    model: 'Arlo Pro 3',
    status: CameraStatus.RECORDING,
    batteryLevel: 42,
    isCharging: true,
    signalStrength: 2,
    lastActivity: new Date().toISOString(),
    thumbnailUrl: 'https://picsum.photos/400/225?random=2',
  },
  {
    id: 'cam_03',
    name: 'Garage Interior',
    model: 'Arlo Essential',
    status: CameraStatus.OFFLINE,
    batteryLevel: 12,
    isCharging: false,
    signalStrength: 1,
    lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    thumbnailUrl: 'https://picsum.photos/400/225?random=3',
  },
  {
    id: 'cam_04',
    name: 'Driveway',
    model: 'Arlo Pro 4',
    status: CameraStatus.ONLINE,
    batteryLevel: 91,
    isCharging: true,
    signalStrength: 4,
    lastActivity: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    thumbnailUrl: 'https://picsum.photos/400/225?random=4',
  },
];

const generateClips = (count: number): Clip[] => {
  const clips: Clip[] = [];
  const cameras = generateCameras();
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const cam = cameras[Math.floor(Math.random() * cameras.length)];
    const timeOffset = Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 7); // Last 7 days
    const duration = Math.floor(Math.random() * 120) + 10; // 10s to 130s

    clips.push({
      id: `clip_${i}`,
      cameraId: cam.id,
      cameraName: cam.name,
      timestamp: new Date(now - timeOffset).toISOString(),
      durationSeconds: duration,
      sizeBytes: duration * 1024 * 1024 * 0.5, // Approx 0.5MB per sec
      source: Math.random() > 0.8 ? 'fallback_stream' : 'cloud',
      thumbnailUrl: `https://picsum.photos/400/225?random=${10 + i}`,
      videoUrl: SAMPLE_VIDEO_URL,
      isLocked: Math.random() > 0.9,
    });
  }
  return clips.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

const generateEvents = (): SystemEvent[] => [
  { id: 'evt_1', type: 'motion', message: 'Motion detected on Backyard', timestamp: new Date().toISOString(), severity: 'info' },
  { id: 'evt_2', type: 'system', message: 'Arlo Auth Token refreshed successfully', timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), severity: 'info' },
  { id: 'evt_3', type: 'error', message: 'FFmpeg process terminated unexpectedly (Driveway)', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), severity: 'error' },
  { id: 'evt_4', type: 'motion', message: 'Motion detected on Front Porch', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), severity: 'info' },
  { id: 'evt_5', type: 'system', message: 'Daily archive cleanup started', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), severity: 'info' },
];

export const getCameras = async (): Promise<Camera[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(generateCameras()), 500));
};

export const getClips = async (): Promise<Clip[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(generateClips(24)), 700));
};

export const getSystemStats = async (): Promise<StorageStats> => {
  return new Promise((resolve) => setTimeout(() => resolve({
    total: 1000 * 1000 * 1000 * 1000, // 1TB
    used: 1000 * 1000 * 1000 * 450, // 450GB
    free: 1000 * 1000 * 1000 * 550, // 550GB
    breakdown: {
      clips: 1000 * 1000 * 1000 * 400,
      system: 1000 * 1000 * 1000 * 10,
      other: 1000 * 1000 * 1000 * 40,
    }
  }), 400));
};

export const getEvents = async (): Promise<SystemEvent[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(generateEvents()), 300));
};