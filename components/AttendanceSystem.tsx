
import React, { useState } from 'react';
import { QrCode, UserCheck, Calendar, Search, CheckCircle2, ScanLine, Clock } from 'lucide-react';
import { UserRole, Hub, Member, AttendanceRecord } from '../types';

interface AttendanceSystemProps {
  role: UserRole;
  hub: Hub;
  members: Member[];
  attendance: AttendanceRecord[];
  setAttendance: React.Dispatch<React.SetStateAction<AttendanceRecord[]>>;
}

const AttendanceSystem: React.FC<AttendanceSystemProps> = ({ role, hub, members, attendance, setAttendance }) => {
  const [activeTab, setActiveTab] = useState<'SCAN' | 'MANUAL'>('MANUAL');
  const [marking, setMarking] = useState<string | null>(null);

  const handleManualMark = (memberId: string) => {
    setMarking(memberId);
    setTimeout(() => {
      const newRecord: AttendanceRecord = {
        id: Math.random().toString(36).substr(2, 9),
        memberId,
        date: new Date().toISOString().split('T')[0],
        timestamp: new Date().toLocaleTimeString(),
        hubId: hub.id
      };
      setAttendance(prev => [newRecord, ...prev]);
      setMarking(null);
    }, 800);
  };

  if (role === 'MEMBER') {
    return (
      <div className="p-5 space-y-6">
        <h2 className="text-2xl font-bold text-slate-900">Attendance History</h2>
        
        <div className="bg-indigo-600 rounded-3xl p-6 text-white space-y-4">
          <div className="flex items-center gap-4">
             <div className="bg-white/20 p-3 rounded-2xl">
                <UserCheck size={24} />
             </div>
             <div>
                <p className="text-xs text-indigo-100 uppercase tracking-widest font-bold">Total Present</p>
                <h3 className="text-3xl font-black">12 Days</h3>
             </div>
          </div>
          <p className="text-xs text-indigo-200">Your average attendance this month is <span className="text-white font-bold">85%</span>. Great job!</p>
        </div>

        <div className="space-y-3">
          <h4 className="font-bold text-slate-800 text-sm px-1">Recent Sessions</h4>
          {[1,2,3,4].map(i => (
             <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="bg-emerald-50 text-emerald-600 p-2 rounded-lg">
                      <CheckCircle2 size={18} />
                   </div>
                   <div>
                      <p className="text-sm font-bold text-slate-900">{new Date(Date.now() - i * 86400000).toLocaleDateString()}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Checked-in at 06:45 AM</p>
                   </div>
                </div>
                <div className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">ON-TIME</div>
             </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-5 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Hub Check-in</h2>
        <div className="bg-slate-100 p-1 rounded-xl flex">
          <button 
            onClick={() => setActiveTab('MANUAL')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'MANUAL' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'}`}
          >
            Manual
          </button>
          <button 
            onClick={() => setActiveTab('SCAN')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'SCAN' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'}`}
          >
            Scan QR
          </button>
        </div>
      </div>

      {activeTab === 'SCAN' ? (
        <div className="space-y-6">
           <div className="aspect-square w-full bg-slate-900 rounded-[32px] relative overflow-hidden flex flex-col items-center justify-center text-white p-8">
              <div className="absolute inset-0 opacity-30 bg-[url('https://picsum.photos/400/400')] bg-cover"></div>
              <div className="relative z-10 w-full aspect-square border-2 border-dashed border-indigo-400 rounded-3xl flex items-center justify-center">
                 <ScanLine size={120} className="text-indigo-400 opacity-50 animate-pulse" />
              </div>
              <p className="relative z-10 mt-6 text-sm font-bold text-indigo-200">Point at Member's Digital Pass</p>
           </div>
           
           <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
              <QrCode className="mx-auto text-indigo-600 mb-4" size={48} />
              <h4 className="font-bold text-slate-900">QR Code Check-in</h4>
              <p className="text-xs text-slate-500 mt-2">Members can also scan the hub's unique QR code printed at your entry gate.</p>
              <button className="mt-4 w-full border-2 border-indigo-600 text-indigo-600 py-3 rounded-2xl font-bold text-sm">Download Hub QR</button>
           </div>
        </div>
      ) : (
        <div className="space-y-6">
           <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search member to mark..." 
                className="w-full bg-white border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:outline-none shadow-sm"
              />
           </div>

           <div className="space-y-3">
              <h4 className="font-bold text-slate-800 text-sm px-1">Today's Check-in List</h4>
              {members.map(member => (
                 <div key={member.id} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between transition-all hover:border-indigo-200">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-slate-500 uppercase">
                          {member.name.charAt(0)}
                       </div>
                       <div>
                          <p className="text-sm font-bold text-slate-900">{member.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{member.planId === 'p2' ? 'Pro Plan' : 'Basic'}</p>
                       </div>
                    </div>
                    {attendance.some(a => a.memberId === member.id && a.date === new Date().toISOString().split('T')[0]) ? (
                       <div className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-xl flex items-center gap-1.5 font-bold text-[10px] uppercase">
                          <CheckCircle2 size={14} /> Checked-in
                       </div>
                    ) : (
                       <button 
                         onClick={() => handleManualMark(member.id)}
                         disabled={marking === member.id}
                         className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                            marking === member.id ? 'bg-indigo-100 text-indigo-300' : 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700'
                         }`}
                       >
                          {marking === member.id ? 'Processing...' : 'Check-in'}
                       </button>
                    )}
                 </div>
              ))}
           </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceSystem;
