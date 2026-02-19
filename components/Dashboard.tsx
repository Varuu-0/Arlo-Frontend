import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Activity, HardDrive, Video, AlertTriangle } from 'lucide-react';
import { StorageStats, SystemEvent } from '../types';
import { formatBytes, timeAgo } from '../utils/format';

interface DashboardProps {
  stats: StorageStats | null;
  events: SystemEvent[];
}

const COLORS = ['#6366f1', '#3b82f6', '#cbd5e1'];

// Mock data for charts
const ACTIVITY_DATA = [
  { name: 'Mon', events: 12 },
  { name: 'Tue', events: 19 },
  { name: 'Wed', events: 8 },
  { name: 'Thu', events: 24 },
  { name: 'Fri', events: 15 },
  { name: 'Sat', events: 32 },
  { name: 'Sun', events: 28 },
];

export const Dashboard: React.FC<DashboardProps> = ({ stats, events }) => {
  const pieData = stats ? [
    { name: 'Clips', value: stats.breakdown.clips },
    { name: 'System', value: stats.breakdown.system },
    { name: 'Free', value: stats.free },
  ] : [];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-slate-400 text-sm font-medium">Total Storage</h3>
            <HardDrive size={20} className="text-indigo-400" />
          </div>
          <p className="text-2xl font-bold text-white">{stats ? formatBytes(stats.used) : '...'}</p>
          <p className="text-xs text-slate-500 mt-1">of {stats ? formatBytes(stats.total) : '...'} used</p>
        </div>
        
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-slate-400 text-sm font-medium">Events Today</h3>
            <Activity size={20} className="text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-white">28</p>
          <p className="text-xs text-slate-500 mt-1">+12% from yesterday</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-slate-400 text-sm font-medium">Active Cameras</h3>
            <Video size={20} className="text-blue-400" />
          </div>
          <p className="text-2xl font-bold text-white">4</p>
          <p className="text-xs text-slate-500 mt-1">All systems operational</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-slate-400 text-sm font-medium">System Health</h3>
            <AlertTriangle size={20} className="text-amber-400" />
          </div>
          <p className="text-2xl font-bold text-white">99.9%</p>
          <p className="text-xs text-slate-500 mt-1">Uptime (30 days)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Chart */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-6">Activity Overview</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ACTIVITY_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#f8fafc' }}
                  cursor={{ fill: '#334155', opacity: 0.2 }}
                />
                <Bar dataKey="events" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Storage Chart */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-2">Storage Distribution</h3>
          <div className="h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                  ))}
                </Pie>
                <Tooltip 
                   formatter={(value: number) => formatBytes(value)}
                   contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#f8fafc' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-white">{stats ? Math.round((stats.used / stats.total) * 100) : 0}%</span>
                <span className="text-xs text-slate-400">Used</span>
            </div>
          </div>
          <div className="space-y-2 mt-2">
            {pieData.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                        <span className="text-slate-300">{item.name}</span>
                    </div>
                    <span className="text-slate-400 font-mono">{formatBytes(item.value)}</span>
                </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent System Events */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-slate-800">
            <h3 className="text-lg font-semibold text-white">Recent System Events</h3>
        </div>
        <div className="divide-y divide-slate-800">
            {events.map(event => (
                <div key={event.id} className="p-4 flex items-start gap-4 hover:bg-slate-800/50 transition-colors">
                    <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                        event.severity === 'error' ? 'bg-red-500' : 
                        event.severity === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
                    }`} />
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-200">{event.message}</p>
                        <p className="text-xs text-slate-500 mt-1">{timeAgo(event.timestamp)} • {event.type.toUpperCase()}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};