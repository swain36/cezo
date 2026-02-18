
import React, { useMemo } from 'react';
import { 
  Users, TrendingUp, AlertCircle, 
  Calendar, ChevronRight, ArrowUpRight, 
  Wallet, Sparkles
} from 'lucide-react';
import { Hub, Member, Transaction } from '../types';
import { 
  AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

interface OwnerDashboardProps {
  hub: Hub;
  members: Member[];
  transactions: Transaction[];
}

const OwnerDashboard: React.FC<OwnerDashboardProps> = ({ hub, members, transactions }) => {
  const stats = useMemo(() => {
    const activeCount = members.filter(m => m.status === 'ACTIVE').length;
    const expiredCount = members.filter(m => m.status === 'EXPIRED').length;
    const totalRevenue = transactions.reduce((sum, t) => sum + t.amount, 0);
    
    return {
      total: members.length,
      active: activeCount,
      expired: expiredCount,
      revenue: totalRevenue
    };
  }, [members, transactions]);

  const chartData = [
    { name: 'Mon', rev: 4000 },
    { name: 'Tue', rev: 3000 },
    { name: 'Wed', rev: 2000 },
    { name: 'Thu', rev: 2780 },
    { name: 'Fri', rev: 1890 },
    { name: 'Sat', rev: 2390 },
    { name: 'Sun', rev: 3490 },
  ];

  return (
    <div className="p-5 space-y-6">
      {/* Welcome & Hub Select */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
          <p className="text-slate-500 text-sm">Welcome back to {hub.name}</p>
        </div>
        <div className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full text-xs font-bold border border-indigo-100 flex items-center gap-1">
          <Sparkles size={12} />
          AI INSIGHTS
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between h-32">
          <div className="bg-blue-50 text-blue-600 w-10 h-10 rounded-xl flex items-center justify-center mb-2">
            <Users size={20} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Total Members</p>
            <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between h-32">
          <div className="bg-emerald-50 text-emerald-600 w-10 h-10 rounded-xl flex items-center justify-center mb-2">
            <Wallet size={20} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Revenue</p>
            <p className="text-2xl font-bold text-slate-900">₹{stats.revenue.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Mini Stats Line */}
      <div className="bg-indigo-600 rounded-3xl p-5 text-white flex justify-between items-center shadow-lg shadow-indigo-100">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-xl">
            <Calendar size={18} />
          </div>
          <div>
            <p className="text-xs text-indigo-100 opacity-80 uppercase tracking-tighter font-bold">Today's Attendance</p>
            <p className="text-lg font-bold">12 Members</p>
          </div>
        </div>
        <button className="bg-white/20 px-4 py-2 rounded-xl text-xs font-bold hover:bg-white/30 transition-colors">
          View All
        </button>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-800">Weekly Revenue</h3>
          <span className="text-emerald-500 text-xs font-bold flex items-center gap-1">
            <TrendingUp size={12} /> +12%
          </span>
        </div>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="rev" stroke="#4f46e5" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
              <Tooltip 
                 contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                 labelStyle={{ fontWeight: 'bold' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity / Alerts */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-800 flex items-center justify-between">
          Renewal Alerts
          <span className="bg-red-50 text-red-600 px-2 py-0.5 rounded text-[10px] font-bold">{stats.expired} Urgent</span>
        </h3>
        <div className="space-y-3">
          {members.filter(m => m.status === 'EXPIRED').map((member) => (
            <div key={member.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-indigo-200 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 font-bold group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{member.name}</p>
                  <p className="text-[10px] text-red-500 font-bold uppercase tracking-tight">Expired 2 days ago</p>
                </div>
              </div>
              <button className="bg-slate-50 p-2 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all">
                <ChevronRight size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Action Button - Floating maybe? */}
      <button className="w-full bg-slate-900 text-white p-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-slate-200 hover:bg-black transition-colors">
        <Sparkles size={18} /> Generate Business Report
      </button>
    </div>
  );
};

export default OwnerDashboard;
