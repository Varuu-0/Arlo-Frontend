import React from 'react';
import { X, Download, Calendar, HardDrive } from 'lucide-react';
import { Clip } from '../types';
import { formatBytes, formatDate, formatDuration } from '../utils/format';

interface VideoPlayerProps {
  clip: Clip | null;
  onClose: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ clip, onClose }) => {
  if (!clip) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-5xl bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-slate-700 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900">
          <div>
            <h3 className="text-lg font-semibold text-white">{clip.cameraName}</h3>
            <p className="text-sm text-slate-400">{formatDate(clip.timestamp)}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Player Container */}
        <div className="relative bg-black aspect-video flex-grow flex items-center justify-center">
            <video 
                src={clip.videoUrl} 
                controls 
                autoPlay 
                className="max-h-full max-w-full w-full h-full"
            >
                Your browser does not support the video tag.
            </video>
        </div>

        {/* Info / Footer */}
        <div className="p-6 bg-slate-900 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <Calendar size={16} />
                    <span>Recorded</span>
                </div>
                <p className="font-medium text-slate-200">{formatDate(clip.timestamp)}</p>
            </div>
            
            <div className="space-y-1">
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <HardDrive size={16} />
                    <span>Source & Size</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 text-xs rounded-full border ${
                        clip.source === 'cloud' 
                        ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' 
                        : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                    }`}>
                        {clip.source === 'cloud' ? 'Arlo Cloud' : 'VPS Stream'}
                    </span>
                    <span className="text-slate-200 font-medium">• {formatBytes(clip.sizeBytes)}</span>
                </div>
            </div>

            <div className="flex items-center justify-end">
                <a 
                    href={clip.videoUrl} 
                    download={`arlo_${clip.id}.mp4`}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors font-medium text-sm"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <Download size={18} />
                    Download MP4
                </a>
            </div>
        </div>
      </div>
    </div>
  );
};