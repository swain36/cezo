
import React, { useState, useEffect } from 'react';
import { 
  UserRole, Hub, Member, View, 
  AttendanceRecord, Transaction, OnboardingStep, Plan
} from './types';
import { MOCK_HUBS, MOCK_MEMBERS, MOCK_TRANSACTIONS } from './mockData';
import Navigation from './components/Navigation';
import OwnerDashboard from './components/OwnerDashboard';
import MemberDashboard from './components/MemberDashboard';
import HubManager from './components/HubManager';
import AttendanceSystem from './components/AttendanceSystem';
import MemberList from './components/MemberList';
import PaymentSystem from './components/PaymentSystem';
import CommunicationCenter from './components/CommunicationCenter';
import OnboardingScreens from './components/OnboardingScreens';
import { ShieldCheck, User as UserIcon } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState<OnboardingStep>('SPLASH');
  const [role, setRole] = useState<UserRole | null>(null);
  const [view, setView] = useState<View>('DASHBOARD');
  
  // Data State
  const [currentHub, setCurrentHub] = useState<Hub>(MOCK_HUBS[0]);
  const [members, setMembers] = useState<Member[]>(MOCK_MEMBERS);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [currentMember, setCurrentMember] = useState<Member | null>(MOCK_MEMBERS[0]);

  // Splash timeout
  useEffect(() => {
    if (step === 'SPLASH') {
      const timer = setTimeout(() => setStep('ROLE_SELECTION'), 2500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const renderView = () => {
    if (role === 'OWNER') {
      switch (view) {
        case 'DASHBOARD':
          return <OwnerDashboard hub={currentHub} members={members} transactions={transactions} />;
        case 'MEMBERS':
          return <MemberList members={members} setMembers={setMembers} />;
        case 'HUBS':
          return <HubManager currentHub={currentHub} setCurrentHub={setCurrentHub} />;
        case 'ATTENDANCE':
          return <AttendanceSystem role="OWNER" hub={currentHub} members={members} attendance={attendance} setAttendance={setAttendance} />;
        case 'PAYMENTS':
          return <PaymentSystem role="OWNER" transactions={transactions} setTransactions={setTransactions} />;
        case 'COMMUNICATION':
          return <CommunicationCenter role="OWNER" hub={currentHub} />;
        default:
          return <OwnerDashboard hub={currentHub} members={members} transactions={transactions} />;
      }
    } else if (role === 'MEMBER') {
      switch (view) {
        case 'DASHBOARD':
          return <MemberDashboard member={currentMember!} hub={currentHub} />;
        case 'ATTENDANCE':
          return <AttendanceSystem role="MEMBER" hub={currentHub} members={members} attendance={attendance} setAttendance={setAttendance} />;
        case 'PAYMENTS':
          return <PaymentSystem role="MEMBER" transactions={transactions} setTransactions={setTransactions} />;
        case 'COMMUNICATION':
          return <CommunicationCenter role="MEMBER" hub={currentHub} />;
        case 'ID_CARD':
          return (
            <div className="p-6 flex flex-col items-center justify-center h-full">
              <div className="bg-gradient-to-br from-indigo-600 to-violet-700 w-full max-w-sm rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                  <ShieldCheck size={120} />
                </div>
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">CEZO PASS</h2>
                    <p className="text-indigo-200 text-sm">{currentHub.name}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <UserIcon size={24} />
                  </div>
                </div>
                <div className="space-y-4 relative z-10">
                   <div>
                    <label className="text-[10px] uppercase tracking-wider text-indigo-200">Name</label>
                    <p className="font-semibold text-lg">{currentMember?.name}</p>
                  </div>
                  <div className="flex gap-8">
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-indigo-200">ID Number</label>
                      <p className="font-mono">{currentMember?.id.toUpperCase()}</p>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-indigo-200">Status</label>
                      <p className="text-sm bg-green-500/30 px-2 py-0.5 rounded-full inline-block border border-green-400/50">ACTIVE</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-white/20 flex justify-center">
                   <div className="bg-white p-2 rounded-lg">
                      <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=CEZO-MEMBER-M1" alt="QR Code" />
                   </div>
                </div>
              </div>
              <p className="mt-6 text-slate-500 text-center px-6">Show this QR code at the entry point of your Hub to mark attendance.</p>
            </div>
          );
        default:
          return <MemberDashboard member={currentMember!} hub={currentHub} />;
      }
    }
    return null;
  };

  if (step !== 'MAIN_APP') {
    return (
      <OnboardingScreens 
        step={step} 
        setStep={setStep} 
        role={role} 
        setRole={setRole}
        setCurrentHub={setCurrentHub}
      />
    );
  }

  return (
    <div className="mobile-frame flex flex-col h-screen overflow-hidden">
      <header className="flex-none px-6 py-4 bg-white border-b border-slate-100 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 w-8 h-8 rounded-lg flex items-center justify-center shadow-md">
            <ShieldCheck className="text-white" size={18} />
          </div>
          <span className="font-black text-xl text-slate-900 tracking-tight italic">CEZO</span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setStep('SPLASH')}
            className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-red-500 transition-colors"
          >
            Logout
          </button>
          <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 overflow-hidden">
             {role === 'OWNER' ? 'O' : 'M'}
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-24 bg-slate-50/50">
        {renderView()}
      </main>

      <Navigation role={role!} currentView={view} setView={setView} />
    </div>
  );
};

export default App;
