import React from 'react';
import { Camera, CameraStatus } from '../types';
import { Battery, BatteryCharging, Wifi, WifiOff, Radio, PlayCircle } from 'lucide-react';
import { timeAgo } from '../utils/format';

interface CameraListProps {
  cameras: Camera[];
}

export const CameraList: React.FC<CameraListProps> = ({ cameras }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {cameras.map(camera => (
        <div key={camera.id} className="group bg-slate-900 border border-slate-800 rounded-xl overflow-hidden transition-all hover:border-slate-600 hover:shadow-xl">
          {/* Camera Feed Thumbnail */}
          <div className="relative aspect-video bg-black">
            <img 
              src={camera.thumbnailUrl} 
              alt={camera.name} 
              className={`w-full h-full object-cover transition-opacity ${camera.status === CameraStatus.OFFLINE ? 'opacity-40 grayscale' : 'opacity-80 group-hover:opacity-100'}`}
            />
            
            {/* Status Overlays */}
            <div className="absolute top-3 left-3 flex gap-2">
              <span className={`px-2 py-1 rounded-md text-xs font-bold tracking-wider uppercase flex items-center gap-1.5 ${
                camera.status === CameraStatus.RECORDING ? 'bg-red-500 text-white animate-pulse' :
                camera.status === CameraStatus.ONLINE ? 'bg-emerald-500/90 text-white' :
                'bg-slate-700/90 text-slate-300'
              }`}>
                {camera.status === CameraStatus.RECORDING && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                {camera.status}
              </span>
            </div>

            {/* Controls Overlay (Hover) */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-all">
                    <PlayCircle size={20} />
                    View Live
                </button>
            </div>
          </div>

          {/* Details */}
          <div className="p-4">
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h3 className="text-lg font-semibold text-white">{camera.name}</h3>
                    <p className="text-sm text-slate-400">{camera.model}</p>
                </div>
                {camera.isCharging ? (
                    <BatteryCharging className="text-green-400" size={24} />
                ) : (
                    <div className="flex items-center gap-1 text-slate-400">
                        <span className={`text-sm font-medium ${camera.batteryLevel < 20 ? 'text-red-400' : ''}`}>{camera.batteryLevel}%</span>
                        <Battery size={20} className={camera.batteryLevel < 20 ? 'text-red-400' : ''} />
                    </div>
                )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <Radio size={14} />
                    <span>Last active {timeAgo(camera.lastActivity)}</span>
                </div>
                <div className="flex items-center gap-1">
                     {Array.from({ length: 4 }).map((_, i) => (
                        <div 
                            key={i} 
                            className={`w-1 h-${2 + i} rounded-sm ${i < camera.signalStrength ? 'bg-indigo-500' : 'bg-slate-700'}`}
                        />
                     ))}
                </div>
            </div>
          </div>
        </div>
      ))}
      
      {/* Add Camera Placeholder */}
      <button className="border-2 border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center min-h-[300px] text-slate-500 hover:text-indigo-400 hover:border-indigo-500/50 hover:bg-slate-900/50 transition-all gap-3">
        <div className="p-4 rounded-full bg-slate-900">
             <WifiOff size={32} />
        </div>
        <span className="font-medium">Add New Camera</span>
      </button>
    </div>
  );
};