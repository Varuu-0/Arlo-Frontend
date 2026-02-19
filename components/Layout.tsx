import React from 'react';
import { ViewState } from '../types';
import { LayoutDashboard, Camera, FolderOpen, Settings, ShieldCheck, LogOut } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onViewChange }) => {
  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => onViewChange(view)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        currentView === view 
          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-950">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r border-slate-800 flex flex-col bg-slate-950 hidden md:flex">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white">
            <ShieldCheck size={20} />
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Arlo Archiver
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <NavItem view="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem view="cameras" icon={Camera} label="Live Feeds" />
          <NavItem view="library" icon={FolderOpen} label="Library" />
          <NavItem view="settings" icon={Settings} label="Settings" />
        </nav>

        <div className="p-4 border-t border-slate-800">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-950/30 rounded-xl transition-colors">
                <LogOut size={20} />
                <span className="font-medium">Sign Out</span>
            </button>
        </div>
      </aside>

      {/* Mobile Nav (Bottom) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 z-40 px-6 py-3 flex justify-between items-center">
         <button onClick={() => onViewChange('dashboard')} className={`p-2 rounded-lg ${currentView === 'dashboard' ? 'text-indigo-400 bg-indigo-400/10' : 'text-slate-400'}`}><LayoutDashboard size={24} /></button>
         <button onClick={() => onViewChange('cameras')} className={`p-2 rounded-lg ${currentView === 'cameras' ? 'text-indigo-400 bg-indigo-400/10' : 'text-slate-400'}`}><Camera size={24} /></button>
         <button onClick={() => onViewChange('library')} className={`p-2 rounded-lg ${currentView === 'library' ? 'text-indigo-400 bg-indigo-400/10' : 'text-slate-400'}`}><FolderOpen size={24} /></button>
         <button onClick={() => onViewChange('settings')} className={`p-2 rounded-lg ${currentView === 'settings' ? 'text-indigo-400 bg-indigo-400/10' : 'text-slate-400'}`}><Settings size={24} /></button>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative pb-20 md:pb-0">
        <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between md:hidden">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white">
                    <ShieldCheck size={20} />
                </div>
                <span className="font-bold text-white">Arlo Archiver</span>
            </div>
        </header>

        <div className="p-6 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};