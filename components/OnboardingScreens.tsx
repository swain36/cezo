
import React, { useState } from 'react';
import { 
  OnboardingStep, UserRole, Hub, Plan 
} from '../types';
import { 
  ShieldCheck, LogIn, UserPlus, ArrowLeft, 
  CheckCircle2, Plus, Trash2, QrCode, 
  ChevronRight, ArrowRight, ScanLine
} from 'lucide-react';

interface OnboardingScreensProps {
  step: OnboardingStep;
  setStep: (step: OnboardingStep) => void;
  role: UserRole | null;
  setRole: (role: UserRole) => void;
  setCurrentHub: (hub: Hub) => void;
}

const OnboardingScreens: React.FC<OnboardingScreensProps> = ({ 
  step, setStep, role, setRole, setCurrentHub 
}) => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [profile, setProfile] = useState({ name: '', email: '' });
  
  // Hub Setup State
  const [hubName, setHubName] = useState('');
  const [hubCategory, setHubCategory] = useState('');
  const [plans, setPlans] = useState<Plan[]>([{ id: '1', name: 'Monthly Basic', price: 1000, durationInDays: 30 }]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    // Auto focus next
    if (value !== '' && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const addPlan = () => {
    setPlans([...plans, { id: Date.now().toString(), name: '', price: 0, durationInDays: 0 }]);
  };

  const removePlan = (id: string) => {
    setPlans(plans.filter(p => p.id !== id));
  };

  if (step === 'SPLASH') {
    return (
      <div className="mobile-frame h-screen bg-indigo-500 flex flex-col items-center justify-center text-white">
        <div className="bg-white p-6 rounded-[40px] shadow-2xl mb-8 animate-bounce">
          <span className="text-indigo-600 text-6xl font-black italic">c</span>
        </div>
        <h1 className="text-5xl font-black italic tracking-tighter">Cezo</h1>
        <p className="mt-4 text-indigo-100 font-bold tracking-[0.2em] uppercase text-[10px]">Manage. Connect. Grow.</p>
      </div>
    );
  }

  if (step === 'ROLE_SELECTION') {
    return (
      <div className="mobile-frame h-screen bg-white flex flex-col p-8 justify-center space-y-12">
        <div className="text-center space-y-2">
          <div className="bg-indigo-600 w-16 h-16 rounded-2xl mx-auto flex items-center justify-center shadow-lg mb-4">
            <ShieldCheck className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight italic">CEZO</h1>
          <p className="text-slate-500 font-medium">Manage. Connect. Grow.</p>
        </div>
        <div className="w-full space-y-4">
          <button 
            onClick={() => { setRole('OWNER'); setStep('MOBILE_LOGIN'); }}
            className="w-full flex items-center justify-between p-6 bg-white border-2 border-slate-200 rounded-3xl hover:border-indigo-600 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="bg-indigo-50 p-3 rounded-xl group-hover:bg-indigo-100 transition-colors">
                <ShieldCheck className="text-indigo-600" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-slate-900">I am an Owner</h3>
                <p className="text-sm text-slate-500">Manage your business & members</p>
              </div>
            </div>
            <LogIn className="text-slate-300 group-hover:text-indigo-600 transition-colors" size={20} />
          </button>
          <button 
            onClick={() => { setRole('MEMBER'); setStep('MOBILE_LOGIN'); }}
            className="w-full flex items-center justify-between p-6 bg-white border-2 border-slate-200 rounded-3xl hover:border-indigo-600 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="bg-emerald-50 p-3 rounded-xl group-hover:bg-emerald-100 transition-colors">
                <UserPlus className="text-emerald-600" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-slate-900">I am a Member</h3>
                <p className="text-sm text-slate-500">Join a hub & track your plans</p>
              </div>
            </div>
            <LogIn className="text-slate-300 group-hover:text-emerald-600 transition-colors" size={20} />
          </button>
        </div>
      </div>
    );
  }

  if (step === 'MOBILE_LOGIN') {
    return (
      <div className="mobile-frame h-screen bg-white flex flex-col p-10 justify-start pt-24 space-y-10">
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Login with Mobile</h2>
          <p className="text-slate-500 text-sm">Enter your phone number to receive a 4-digit code.</p>
        </div>
        <div className="space-y-8">
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-lg">+91</div>
            <input 
              type="tel"
              placeholder="00000 00000"
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 pl-16 text-xl font-bold focus:border-indigo-600 focus:bg-white transition-all outline-none"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setStep('OTP_VERIFY')}
            className="w-full bg-indigo-300 hover:bg-indigo-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-indigo-100 transition-all"
          >
            Get OTP
          </button>
        </div>
      </div>
    );
  }

  if (step === 'OTP_VERIFY') {
    return (
      <div className="mobile-frame h-screen bg-white flex flex-col p-10 justify-start pt-16 space-y-10">
        <button onClick={() => setStep('MOBILE_LOGIN')} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
          <ArrowLeft size={20} />
        </button>
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Verify OTP</h2>
          <p className="text-slate-500 text-sm">Sent to +91 {phone || '5778999999'}</p>
        </div>
        <div className="space-y-10">
          <div className="flex justify-between gap-4">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                type="text"
                maxLength={1}
                className="w-full aspect-square bg-slate-50 border-2 border-slate-100 rounded-2xl text-center text-2xl font-black focus:border-indigo-600 focus:bg-white outline-none"
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
              />
            ))}
          </div>
          <div className="space-y-4">
            <button 
              onClick={() => setStep('PROFILE_SETUP')}
              className="w-full bg-indigo-300 hover:bg-indigo-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-indigo-100 transition-all"
            >
              Verify & Continue
            </button>
            <p className="text-center text-xs text-slate-400 font-bold">Didn't receive code? <span className="text-indigo-600 cursor-pointer">Resend</span></p>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'PROFILE_SETUP') {
    return (
      <div className="mobile-frame h-screen bg-white flex flex-col p-10 justify-start pt-24 space-y-10">
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Set Up Profile</h2>
          <p className="text-slate-500 text-sm">Tell us your name to get started.</p>
        </div>
        <div className="space-y-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
            <input 
              type="text"
              placeholder="John Doe"
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 text-lg font-bold focus:border-indigo-600 focus:bg-white outline-none"
              value={profile.name}
              onChange={(e) => setProfile({...profile, name: e.target.value})}
            />
          </div>
          <button 
            onClick={() => {
              if (role === 'OWNER') setStep('OWNER_HUB_SETUP');
              else setStep('MEMBER_JOIN');
            }}
            className="w-full bg-indigo-300 hover:bg-indigo-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-3"
          >
            <CheckCircle2 size={18} /> Complete Setup
          </button>
        </div>
      </div>
    );
  }

  // Owner Flow
  if (step === 'OWNER_HUB_SETUP') {
    return (
      <div className="mobile-frame h-screen bg-slate-50 flex flex-col">
        <div className="bg-indigo-600 p-10 pt-16 pb-20 rounded-b-[40px] text-white space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Step 1 of 3</span>
            <div className="flex gap-1.5">
               <div className="w-8 h-1 bg-white rounded-full"></div>
               <div className="w-8 h-1 bg-white/30 rounded-full"></div>
               <div className="w-8 h-1 bg-white/30 rounded-full"></div>
            </div>
          </div>
          <h2 className="text-4xl font-black tracking-tighter">Create Your Hub</h2>
        </div>
        
        <div className="flex-1 -mt-10 px-8">
           <div className="bg-white p-8 rounded-[32px] shadow-2xl space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Service Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Iron Gym, Smart Academy"
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
                  value={hubName}
                  onChange={(e) => setHubName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold focus:outline-none appearance-none"
                  value={hubCategory}
                  onChange={(e) => setHubCategory(e.target.value)}
                >
                  <option value="">Select Category</option>
                  <option value="Gym & Fitness">Gym & Fitness</option>
                  <option value="Tuition Center">Tuition Center</option>
                  <option value="Sports Club">Sports Club</option>
                  <option value="Yoga Studio">Yoga Studio</option>
                  <option value="Coaching Institute">Coaching Institute</option>
                </select>
              </div>
              <button 
                onClick={() => setStep('OWNER_PLANS')}
                className="w-full bg-indigo-300 hover:bg-indigo-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm shadow-lg transition-all"
              >
                Continue
              </button>
           </div>
        </div>
      </div>
    );
  }

  if (step === 'OWNER_PLANS') {
    return (
      <div className="mobile-frame h-screen bg-slate-50 flex flex-col">
        <div className="bg-indigo-600 p-10 pt-16 pb-20 rounded-b-[40px] text-white space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Step 2 of 3</span>
            <div className="flex gap-1.5">
               <div className="w-8 h-1 bg-white rounded-full"></div>
               <div className="w-8 h-1 bg-white rounded-full"></div>
               <div className="w-8 h-1 bg-white/30 rounded-full"></div>
            </div>
          </div>
          <h2 className="text-4xl font-black tracking-tighter">Subscription Plans</h2>
        </div>
        
        <div className="flex-1 -mt-10 px-8 pb-32 overflow-y-auto no-scrollbar">
           <div className="space-y-4">
              {plans.map((plan, idx) => (
                <div key={plan.id} className="bg-white p-6 rounded-[32px] shadow-xl space-y-6 relative border border-slate-100">
                  <div className="flex justify-between items-center">
                    <h4 className="font-black text-slate-800 uppercase text-[10px] tracking-widest">Plan #{idx + 1}</h4>
                    {plans.length > 1 && <button onClick={() => removePlan(plan.id)} className="text-red-400"><Trash2 size={16} /></button>}
                  </div>
                  <input 
                    type="text" 
                    placeholder="Plan Name (e.g. Monthly Basic)"
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-sm font-bold"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input type="number" placeholder="Price (₹)" className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-sm font-bold" />
                    <input type="number" placeholder="Duration (Days)" className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-sm font-bold" />
                  </div>
                </div>
              ))}

              <button 
                onClick={addPlan}
                className="w-full border-2 border-dashed border-indigo-200 p-5 rounded-[32px] text-indigo-400 font-bold text-sm flex items-center justify-center gap-2 hover:bg-indigo-50 transition-colors"
              >
                <Plus size={18} /> Add New Plan
              </button>
           </div>
        </div>

        <div className="fixed bottom-0 w-full max-w-[480px] bg-indigo-600 p-6 shadow-[0_-10px_30px_rgba(79,70,229,0.2)]">
           <button 
             onClick={() => setStep('OWNER_FINALIZE')}
             className="w-full text-white font-black uppercase tracking-widest py-2"
           >
             Next: Finalize Hub
           </button>
        </div>
      </div>
    );
  }

  if (step === 'OWNER_FINALIZE') {
    return (
      <div className="mobile-frame h-screen bg-slate-50 flex flex-col">
        <div className="bg-indigo-600 p-10 pt-16 pb-20 rounded-b-[40px] text-white space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Step 3 of 3</span>
            <div className="flex gap-1.5">
               <div className="w-8 h-1 bg-white rounded-full"></div>
               <div className="w-8 h-1 bg-white rounded-full"></div>
               <div className="w-8 h-1 bg-white rounded-full"></div>
            </div>
          </div>
          <h2 className="text-4xl font-black tracking-tighter">You're All Set!</h2>
        </div>
        
        <div className="flex-1 -mt-10 px-8">
           <div className="bg-white p-8 rounded-[40px] shadow-2xl space-y-8 flex flex-col items-center text-center">
              <div className="relative">
                <div className="bg-slate-50 p-6 rounded-[32px] w-48 h-48 flex items-center justify-center">
                   <QrCode size={100} className="text-slate-800" />
                </div>
                <div className="absolute -top-2 -right-2 bg-emerald-500 text-white p-1 rounded-full border-4 border-white">
                   <CheckCircle2 size={16} />
                </div>
              </div>
              
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Join Code</p>
                <h3 className="text-4xl font-black text-indigo-600 tracking-tighter">CEZO-2024</h3>
              </div>

              <div className="bg-indigo-50 p-4 rounded-2xl w-full">
                <p className="text-xs text-indigo-900/60 leading-relaxed">Members can join using this code or by scanning the QR above.</p>
              </div>

              <button 
                onClick={() => setStep('MAIN_APP')}
                className="w-full bg-emerald-500 text-white py-5 rounded-3xl font-black uppercase tracking-widest text-sm shadow-xl shadow-emerald-100 transition-all"
              >
                Enter Dashboard
              </button>
           </div>
        </div>
      </div>
    );
  }

  // Member Flow
  if (step === 'MEMBER_JOIN') {
    return (
      <div className="mobile-frame h-screen bg-white flex flex-col p-10 justify-start pt-16 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Join a Hub</h2>
          <p className="text-slate-500 text-sm">Enter the secret code or scan QR code shared by your provider.</p>
        </div>

        <div className="bg-slate-50/50 border border-slate-100 rounded-[40px] p-8 space-y-8 shadow-sm">
           <div className="flex flex-col items-center gap-3">
              <div className="bg-indigo-50 p-5 rounded-3xl text-indigo-600">
                <QrCode size={40} />
              </div>
              <span className="text-xs font-black text-indigo-600 uppercase tracking-widest">Scan QR Code</span>
           </div>

           <div className="relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
              <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest text-slate-400"><span className="bg-white px-2">Or Enter Code</span></div>
           </div>

           <input 
             type="text" 
             placeholder="E.G. CEZO-1234"
             className="w-full bg-white border border-slate-100 rounded-2xl p-5 text-center text-lg font-black tracking-widest uppercase focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all"
           />

           <button 
             onClick={() => setStep('MAIN_APP')}
             className="w-full bg-indigo-300 hover:bg-indigo-600 text-white py-5 rounded-3xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-xl shadow-indigo-100"
           >
             Request to Join <ArrowRight size={18} />
           </button>
        </div>

        <div className="space-y-4">
           <h4 className="font-black text-slate-900 text-sm">Nearby Hubs</h4>
           <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
              {['Iron Gym', 'Yoga Life', 'Peak Center'].map(hub => (
                <div key={hub} className="flex-none w-32 h-32 bg-slate-50 border border-slate-100 rounded-3xl p-4 flex flex-col justify-end">
                   <p className="text-xs font-bold text-slate-800">{hub}</p>
                   <p className="text-[10px] text-slate-400 uppercase tracking-tighter">0.5 km away</p>
                </div>
              ))}
           </div>
           <button onClick={() => setStep('MAIN_APP')} className="w-full text-center text-slate-400 font-bold text-sm">Skip for now</button>
        </div>
      </div>
    );
  }

  return null;
};

export default OnboardingScreens;
