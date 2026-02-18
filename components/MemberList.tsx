
import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Plus, Phone, Mail, Clock } from 'lucide-react';
import { Member } from '../types';

interface MemberListProps {
  members: Member[];
  setMembers: React.Dispatch<React.SetStateAction<Member[]>>;
}

const MemberList: React.FC<MemberListProps> = ({ members, setMembers }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'ACTIVE' | 'EXPIRED'>('ALL');

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'ALL' || m.status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-5 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Members</h2>
        <button className="bg-indigo-600 text-white p-2.5 rounded-2xl shadow-lg shadow-indigo-100 flex items-center gap-2 font-bold text-sm">
          <Plus size={18} /> Add
        </button>
      </div>

      {/* Search & Filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name or phone..." 
            className="w-full bg-white border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {(['ALL', 'ACTIVE', 'EXPIRED'] as const).map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeFilter === filter 
                ? 'bg-slate-900 text-white shadow-md' 
                : 'bg-white text-slate-500 border border-slate-100 hover:bg-slate-50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Member Cards */}
      <div className="space-y-4">
        {filteredMembers.map((member) => (
          <div key={member.id} className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4 relative overflow-hidden group">
            {member.status === 'EXPIRED' && (
              <div className="absolute top-0 right-0 w-2 h-full bg-red-500" />
            )}
            
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center font-bold text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">{member.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                      member.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                    }`}>
                      {member.status}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                      Joined {new Date(member.joinDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                </div>
              </div>
              <button className="text-slate-300 hover:text-slate-600 p-1">
                <MoreVertical size={20} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button className="bg-slate-50 hover:bg-slate-100 p-3 rounded-2xl flex items-center gap-2 transition-colors">
                <Phone size={14} className="text-slate-400" />
                <span className="text-xs font-bold text-slate-600">Call</span>
              </button>
              <button className="bg-slate-50 hover:bg-slate-100 p-3 rounded-2xl flex items-center gap-2 transition-colors">
                <Mail size={14} className="text-slate-400" />
                <span className="text-xs font-bold text-slate-600">Message</span>
              </button>
            </div>

            <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
              <div className="flex items-center gap-1.5 text-slate-400">
                <Clock size={14} />
                <span className="text-[10px] font-bold uppercase tracking-wider">Attendance: {member.attendanceCount} days</span>
              </div>
              <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-1 rounded">
                Renew Plan
              </p>
            </div>
          </div>
        ))}
        {filteredMembers.length === 0 && (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <p className="text-slate-400 font-bold">No members found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MemberList;
