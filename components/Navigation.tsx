
import React from 'react';
import { LayoutDashboard, Users, CalendarCheck, CreditCard, MessageCircle, MoreHorizontal, IdCard } from 'lucide-react';
import { UserRole, View } from '../types';

interface NavigationProps {
  role: UserRole;
  currentView: View;
  setView: (view: View) => void;
}

const Navigation: React.FC<NavigationProps> = ({ role, currentView, setView }) => {
  const ownerNav = [
    { view: 'DASHBOARD', icon: LayoutDashboard, label: 'Hub' },
    { view: 'MEMBERS', icon: Users, label: 'Members' },
    { view: 'ATTENDANCE', icon: CalendarCheck, label: 'Check-in' },
    { view: 'PAYMENTS', icon: CreditCard, label: 'Wallet' },
    { view: 'COMMUNICATION', icon: MessageCircle, label: 'Chat' },
  ];

  const memberNav = [
    { view: 'DASHBOARD', icon: LayoutDashboard, label: 'Home' },
    { view: 'ATTENDANCE', icon: CalendarCheck, label: 'History' },
    { view: 'PAYMENTS', icon: CreditCard, label: 'Pay' },
    { view: 'ID_CARD', icon: IdCard, label: 'Pass' },
    { view: 'COMMUNICATION', icon: MessageCircle, label: 'Support' },
  ];

  const activeNav = role === 'OWNER' ? ownerNav : memberNav;

  return (
    <nav className="fixed bottom-0 w-full max-w-[480px] bg-white border-t border-slate-100 px-2 py-2 flex justify-around items-center z-50 shadow-[0_-1px_15px_rgba(0,0,0,0.02)]">
      {activeNav.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.view;
        return (
          <button
            key={item.view}
            onClick={() => setView(item.view as View)}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
              isActive ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <div className={`p-1 rounded-lg ${isActive ? 'bg-indigo-50' : ''}`}>
              <Icon size={isActive ? 24 : 22} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'opacity-100' : 'opacity-60'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navigation;
