import React, { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { CameraList } from './components/CameraList';
import { ClipLibrary } from './components/ClipLibrary';
import { VideoPlayer } from './components/VideoPlayer';
import { ViewState, Camera, Clip, StorageStats, SystemEvent } from './types';
import { getCameras, getClips, getEvents, getSystemStats } from './services/mockDataService';
import { RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  // Navigation State
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  
  // Data State
  const [cameras, setCameras] = useState<Camera[]>([]);
  const [clips, setClips] = useState<Clip[]>([]);
  const [stats, setStats] = useState<StorageStats | null>(null);
  const [events, setEvents] = useState<SystemEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // UI State
  const [selectedClip, setSelectedClip] = useState<Clip | null>(null);

  const refreshData = async () => {
    setIsLoading(true);
    try {
      const [camData, clipData, statData, eventData] = await Promise.all([
        getCameras(),
        getClips(),
        getSystemStats(),
        getEvents()
      ]);
      setCameras(camData);
      setClips(clipData);
      setStats(statData);
      setEvents(eventData);
    } catch (err) {
      console.error("Failed to fetch data", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
    // Simulate live polling every 30s
    const interval = setInterval(refreshData, 30000);
    return () => clearInterval(interval);
  }, []);

  const renderContent = () => {
    if (isLoading && !cameras.length) {
      return (
        <div className="flex items-center justify-center h-[60vh]">
          <div className="flex flex-col items-center gap-4 text-slate-500">
            <RefreshCw className="animate-spin" size={32} />
            <p>Connecting to Arlo VPS Backend...</p>
          </div>
        </div>
      );
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard stats={stats} events={events} />;
      case 'cameras':
        return <CameraList cameras={cameras} />;
      case 'library':
        return <ClipLibrary clips={clips} onPlay={setSelectedClip} />;
      case 'settings':
        return (
          <div className="bg-slate-900 rounded-xl p-8 text-center border border-slate-800">
            <h2 className="text-2xl font-bold text-white mb-2">Settings</h2>
            <p className="text-slate-400">Settings module configuration would go here.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Layout currentView={currentView} onViewChange={setCurrentView}>
        <div className="mb-6 flex justify-between items-end">
            <div>
                <h2 className="text-2xl font-bold text-white capitalize">{currentView === 'library' ? 'Clip Library' : currentView.replace('-', ' ')}</h2>
                <p className="text-slate-400 text-sm">
                    {currentView === 'dashboard' && `Overview for ${cameras.length} active cameras`}
                    {currentView === 'cameras' && 'Live view and status monitoring'}
                    {currentView === 'library' && `${clips.length} archives stored locally`}
                </p>
            </div>
            {!isLoading && (
                <button 
                    onClick={refreshData}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                    title="Refresh Data"
                >
                    <RefreshCw size={20} />
                </button>
            )}
        </div>
        {renderContent()}
      </Layout>

      {/* Video Modal */}
      <VideoPlayer clip={selectedClip} onClose={() => setSelectedClip(null)} />
    </>
  );
};

export default App;