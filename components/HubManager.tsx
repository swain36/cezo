
import React, { useState } from 'react';
import { Plus, Layout, MapPin, Share2, Copy, Trash2, ArrowRight } from 'lucide-react';
import { Hub } from '../types';
import { MOCK_HUBS } from '../mockData';

interface HubManagerProps {
  currentHub: Hub;
  setCurrentHub: (hub: Hub) => void;
}

const HubManager: React.FC<HubManagerProps> = ({ currentHub, setCurrentHub }) => {
  const [isCreating, setIsCreating] = useState(false);

  return (
    <div className="p-5 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Manage Hubs</h2>
        <button 
          onClick={() => setIsCreating(true)}
          className="bg-indigo-600 text-white p-2.5 rounded-2xl shadow-lg shadow-indigo-100 flex items-center gap-2 font-bold text-sm"
        >
          <Plus size={18} /> Create New
        </button>
      </div>

      <div className="space-y-4">
        {MOCK_HUBS.map(hub => (
          <div 
            key={hub.id} 
            className={`p-6 rounded-[32px] border-2 transition-all cursor-pointer relative overflow-hidden group ${
              currentHub.id === hub.id 
              ? 'border-indigo-600 bg-white shadow-xl shadow-indigo-50' 
              : 'border-slate-100 bg-white/50 hover:border-slate-200'
            }`}
            onClick={() => setCurrentHub(hub)}
          >
            {currentHub.id === hub.id && (
              <div className="absolute top-0 right-0 bg-indigo-600 text-white px-4 py-1.5 rounded-bl-3xl text-[10px] font-black uppercase tracking-widest">
                Active Workspace
              </div>
            )}
            
            <div className="flex items-center gap-4 mb-6">
               <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${
                 currentHub.id === hub.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'
               }`}>
                  <Layout size={28} />
               </div>
               <div>
                  <h3 className="text-xl font-bold text-slate-900">{hub.name}</h3>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <MapPin size={14} /> {hub.location || 'Location not set'}
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 p-3 rounded-2xl">
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Join Code</p>
                 <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-slate-900">{hub.joinCode}</span>
                    <Copy size={14} className="text-slate-300 hover:text-indigo-600 transition-colors" />
                 </div>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl">
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Category</p>
                 <span className="font-bold text-slate-900">{hub.category}</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 flex gap-4">
               <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-500 hover:bg-slate-50">
                  <Share2 size={16} /> Share Hub
               </button>
               <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-red-100 text-xs font-bold text-red-500 hover:bg-red-50">
                  <Trash2 size={16} /> Archive
               </button>
            </div>
          </div>
        ))}
      </div>

      {isCreating && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] p-6 flex items-end sm:items-center justify-center">
          <div className="bg-white w-full max-w-sm rounded-[40px] p-8 space-y-6 animate-in slide-in-from-bottom duration-300">
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900">Create New Hub</h3>
              <p className="text-slate-500 text-sm">Build your digital workspace in seconds.</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Business Name</label>
                <input type="text" placeholder="e.g. Iron Gym" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:border-indigo-600 focus:bg-white outline-none transition-all" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Category</label>
                <select className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:border-indigo-600 focus:bg-white outline-none transition-all">
                  <option>Gym & Fitness</option>
                  <option>Education / Tuition</option>
                  <option>Sports Academy</option>
                  <option>Dance Studio</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
               <button onClick={() => setIsCreating(false)} className="flex-1 py-4 text-sm font-bold text-slate-400">Cancel</button>
               <button className="flex-[2] bg-indigo-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-xl shadow-indigo-100">
                  Create Hub <ArrowRight size={16} />
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HubManager;
