
import React, { useState } from 'react';
import { Send, Image, MessageSquare, Megaphone, User, Clock } from 'lucide-react';
import { UserRole, Hub } from '../types';

interface CommunicationCenterProps {
  role: UserRole;
  hub: Hub;
}

const CommunicationCenter: React.FC<CommunicationCenterProps> = ({ role, hub }) => {
  const [msgType, setMsgType] = useState<'CHAT' | 'ANNOUNCE'>(role === 'OWNER' ? 'ANNOUNCE' : 'CHAT');

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="p-5 flex-none bg-white border-b border-slate-100">
        <h2 className="text-2xl font-bold text-slate-900">Communication</h2>
        <div className="bg-slate-100 p-1 rounded-2xl flex mt-4">
          {role === 'OWNER' && (
            <button 
              onClick={() => setMsgType('ANNOUNCE')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                msgType === 'ANNOUNCE' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'
              }`}
            >
              <Megaphone size={14} /> Broadcast
            </button>
          )}
          <button 
            onClick={() => setMsgType('CHAT')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              msgType === 'CHAT' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'
            }`}
          >
            <MessageSquare size={14} /> Messages
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {msgType === 'ANNOUNCE' ? (
          <div className="space-y-4">
            <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 space-y-4">
               <div className="flex items-center gap-3">
                  <div className="bg-indigo-600 text-white p-2 rounded-xl">
                     <Megaphone size={18} />
                  </div>
                  <h4 className="font-bold text-indigo-900">Create Announcement</h4>
               </div>
               <textarea 
                  placeholder="Share something with all hub members..."
                  className="w-full bg-white border border-indigo-200/50 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  rows={4}
               />
               <div className="flex justify-between items-center">
                  <button className="text-indigo-400 p-2 hover:text-indigo-600 transition-colors">
                    <Image size={24} />
                  </button>
                  <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold text-sm shadow-lg shadow-indigo-100">
                    Post to Hub
                  </button>
               </div>
            </div>

            <div className="space-y-4">
              <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Past Announcements</h5>
              {[1, 2].map(i => (
                <div key={i} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                       <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 font-bold text-xs">O</div>
                       <div>
                          <p className="text-xs font-bold text-slate-900">Hub Admin</p>
                          <p className="text-[10px] text-slate-400">2 days ago</p>
                       </div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">The holiday schedule has been updated. Please check the timings for coming weekend in the Hub rules section.</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
             {role === 'OWNER' ? (
               <div className="space-y-3">
                  {['Aryan', 'Sanya', 'Vikram'].map(name => (
                    <div key={name} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between group cursor-pointer hover:border-indigo-200 transition-all">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center font-bold text-slate-500 group-hover:bg-indigo-50 transition-colors">
                            {name.charAt(0)}
                          </div>
                          <div>
                             <h4 className="font-bold text-slate-900">{name}</h4>
                             <p className="text-xs text-slate-500 truncate max-w-[150px]">Thanks for the update! See you tomorrow.</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <p className="text-[10px] text-slate-400 font-bold mb-1">10:45 AM</p>
                          <span className="bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">2</span>
                       </div>
                    </div>
                  ))}
               </div>
             ) : (
               <div className="flex flex-col h-full bg-slate-50 rounded-3xl p-4 space-y-4 border border-slate-200/50">
                  <div className="flex justify-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase bg-white px-3 py-1 rounded-full shadow-sm">Yesterday</span>
                  </div>
                  
                  <div className="flex gap-3 max-w-[80%]">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex-none flex items-center justify-center text-white text-xs font-bold">A</div>
                    <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-slate-100">
                      <p className="text-xs text-slate-700 leading-relaxed">Hello! Your subscription for 'Pro Monthly' is expiring in 3 days. Would you like to renew it?</p>
                      <span className="text-[10px] text-slate-400 mt-2 block text-right">09:12 AM</span>
                    </div>
                  </div>

                  <div className="flex gap-3 max-w-[80%] ml-auto flex-row-reverse">
                    <div className="w-8 h-8 bg-slate-200 rounded-lg flex-none flex items-center justify-center text-slate-600 text-xs font-bold">ME</div>
                    <div className="bg-indigo-600 p-3 rounded-2xl rounded-tr-none shadow-md">
                      <p className="text-xs text-white leading-relaxed">Sure, I'll pay via the UPI dashboard this evening. Thanks for the reminder!</p>
                      <span className="text-[10px] text-indigo-200 mt-2 block text-right">10:45 AM</span>
                    </div>
                  </div>

                  <div className="absolute bottom-24 left-10 right-10 bg-white border border-slate-200 rounded-2xl p-2 flex items-center gap-2 shadow-xl">
                    <input 
                      type="text" 
                      placeholder="Type a message..." 
                      className="flex-1 px-4 py-2 text-sm focus:outline-none"
                    />
                    <button className="bg-indigo-600 text-white p-2 rounded-xl">
                      <Send size={18} />
                    </button>
                  </div>
               </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunicationCenter;
