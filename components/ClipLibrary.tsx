import React, { useState, useMemo } from 'react';
import { Clip } from '../types';
import { Search, Filter, Calendar, Cloud, Video, Play } from 'lucide-react';
import { formatDuration, timeAgo, formatBytes } from '../utils/format';

interface ClipLibraryProps {
  clips: Clip[];
  onPlay: (clip: Clip) => void;
}

export const ClipLibrary: React.FC<ClipLibraryProps> = ({ clips, onPlay }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'cloud' | 'fallback'>('all');

  const filteredClips = useMemo(() => {
    return clips.filter(clip => {
      const matchesSearch = clip.cameraName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSource = sourceFilter === 'all' 
        ? true 
        : sourceFilter === 'cloud' 
            ? clip.source === 'cloud' 
            : clip.source === 'fallback_stream';
      return matchesSearch && matchesSource;
    });
  }, [clips, searchTerm, sourceFilter]);

  return (
    <div className="space-y-6">
      {/* Filters Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-900 p-4 rounded-xl border border-slate-800">
        <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
                type="text" 
                placeholder="Search by camera name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <button 
                onClick={() => setSourceFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${sourceFilter === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'}`}
            >
                All Clips
            </button>
            <button 
                onClick={() => setSourceFilter('cloud')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${sourceFilter === 'cloud' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'}`}
            >
                <Cloud size={14} />
                Arlo Cloud
            </button>
            <button 
                onClick={() => setSourceFilter('fallback')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${sourceFilter === 'fallback' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'}`}
            >
                <Video size={14} />
                VPS Fallback
            </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredClips.map(clip => (
            <div 
                key={clip.id} 
                onClick={() => onPlay(clip)}
                className="group bg-slate-900 border border-slate-800 rounded-lg overflow-hidden cursor-pointer hover:border-indigo-500/50 transition-all hover:shadow-lg hover:shadow-indigo-500/10"
            >
                <div className="relative aspect-video bg-black">
                    <img src={clip.thumbnailUrl} alt={clip.cameraName} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-1.5 py-0.5 rounded text-xs font-mono text-white">
                        {formatDuration(clip.durationSeconds)}
                    </div>
                    
                    <div className="absolute top-2 left-2">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            clip.source === 'cloud' ? 'bg-blue-500/90 text-white' : 'bg-amber-500/90 text-white'
                        }`}>
                            {clip.source === 'cloud' ? 'CLOUD' : 'VPS'}
                        </span>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                        <div className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white transform scale-90 group-hover:scale-100 transition-transform">
                            <Play size={24} fill="currentColor" />
                        </div>
                    </div>
                </div>
                
                <div className="p-3">
                    <div className="flex justify-between items-start mb-1">
                        <h4 className="font-medium text-slate-200 line-clamp-1">{clip.cameraName}</h4>
                        <span className="text-xs text-slate-500 font-mono">{formatBytes(clip.sizeBytes)}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <Calendar size={12} />
                        <span>{timeAgo(clip.timestamp)}</span>
                    </div>
                </div>
            </div>
        ))}
        {filteredClips.length === 0 && (
            <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-500">
                <Filter size={48} className="mb-4 opacity-50" />
                <p className="text-lg">No clips found matching filters.</p>
            </div>
        )}
      </div>
    </div>
  );
};