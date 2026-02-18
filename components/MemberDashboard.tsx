
import React from 'react';
import { 
  Calendar, CreditCard, ChevronRight, 
  MapPin, Bell, Star, Trophy, MessageSquare 
} from 'lucide-react';
import { Hub, Member } from '../types';

interface MemberDashboardProps {
  member: Member;
  hub: Hub;
}

const MemberDashboard: React.FC<MemberDashboardProps> = ({ member, hub }) => {
  return (
    <div className="p-5 space-y-6">
      {/* Profile Header */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center font-black text-indigo-600 text-xl border-2 border-indigo-200 shadow-inner">
            {member.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Hi, {member.name.split(' ')[0]}!</h2>
            <p className="text-slate-500 text-xs flex items-center gap-1">
              <MapPin size={12} className="text-indigo-500" /> {hub.name}
            </p>
          </div>
        </div>
        <button className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm text-slate-400 relative">
          <Bell size={20} />
          <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>

      {/* Membership Card (Sleek) */}
      <div className="bg-slate-900 rounded-[32px] p-6 text-white space-y-8 relative overflow-hidden shadow-2xl shadow-slate-200">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full -ml-16 -mb-16 blur-3xl"></div>
        
        <div className="flex justify-between items-center relative z-10">
          <div className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-indigo-300 border border-white/5">
            Active Membership
          </div>
          <span className="text-xs font-mono text-slate-400">ID: {member.id.toUpperCase()}</span>
        </div>

        <div className="relative z-10">
          <p className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Your Plan</p>
          <h3 className="text-3xl font-black">Quarterly Pro</h3>
        </div>

        <div className="flex justify-between items-end relative z-10">
          <div>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold mb-1">Expires On</p>
            <p className="font-bold text-sm">March 24, 2024</p>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-700 px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-900/50">
            Renew
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: Trophy, label: 'Rank', value: '#12', color: 'text-amber-500', bg: 'bg-amber-50' },
          { icon: Calendar, label: 'Attd.', value: '12/20', color: 'text-blue-500', bg: 'bg-blue-50' },
          { icon: Star, label: 'Points', value: '450', color: 'text-emerald-500', bg: 'bg-emerald-50' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center gap-2">
            <div className={`${stat.bg} ${stat.color} p-2 rounded-xl`}>
              <stat.icon size={18} />
            </div>
            <div className="text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{stat.label}</p>
              <p className="font-black text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Hub Updates */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-800 px-1">Announcements</h3>
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm relative group overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-50 rounded-full -mr-10 -mt-10 group-hover:bg-indigo-100 transition-colors"></div>
          <div className="flex gap-4 relative z-10">
            <div className="bg-indigo-50 p-3 rounded-2xl h-fit">
              <Bell size={20} className="text-indigo-600" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900">Summer Bootcamp Starting!</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">Enrollments are now open for the intense 4-week summer bootcamp. Limited slots available!</p>
              <button className="text-indigo-600 font-bold text-xs mt-3 flex items-center gap-1 group">
                Register Now <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hub Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-3 group transition-all hover:bg-slate-50">
          <div className="bg-emerald-50 text-emerald-600 p-2 rounded-xl group-hover:scale-110 transition-transform">
            <MessageSquare size={18} />
          </div>
          <span className="text-xs font-bold text-slate-700">Message Owner</span>
        </button>
        <button className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-3 group transition-all hover:bg-slate-50">
          <div className="bg-blue-50 text-blue-600 p-2 rounded-xl group-hover:scale-110 transition-transform">
             <CreditCard size={18} />
          </div>
          <span className="text-xs font-bold text-slate-700">Receipts</span>
        </button>
      </div>
    </div>
  );
};

export default MemberDashboard;
