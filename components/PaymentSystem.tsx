
import React from 'react';
import { 
  CreditCard, ArrowUpRight, ArrowDownLeft, 
  Search, ShieldCheck, Wallet, Receipt,
  Smartphone, Zap, Send
} from 'lucide-react';
import { UserRole, Transaction } from '../types';

interface PaymentSystemProps {
  role: UserRole;
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
}

const PaymentSystem: React.FC<PaymentSystemProps> = ({ role, transactions }) => {
  return (
    <div className="p-5 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Cezo Wallet</h2>
        <div className="bg-indigo-50 text-indigo-600 p-2 rounded-xl">
           <ShieldCheck size={20} />
        </div>
      </div>

      {/* Wallet Card */}
      <div className="bg-indigo-600 rounded-[32px] p-6 text-white shadow-2xl shadow-indigo-100 space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-20">
          <Wallet size={120} />
        </div>
        <div>
          <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-1">Available Balance</p>
          <h3 className="text-4xl font-black italic">₹{role === 'OWNER' ? '45,280' : '1,250'}.00</h3>
        </div>
        <div className="flex gap-4 relative z-10">
          <button className="flex-1 bg-white text-indigo-600 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg flex items-center justify-center gap-2">
            <ArrowUpRight size={14} /> Send
          </button>
          <button className="flex-1 bg-white/20 text-white py-3 rounded-2xl font-black text-xs uppercase tracking-widest backdrop-blur-md flex items-center justify-center gap-2">
            <ArrowDownLeft size={14} /> Add
          </button>
        </div>
      </div>

      {/* Secondary UPI Features (Compact Grid) */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: Smartphone, label: 'Recharge', color: 'bg-emerald-50 text-emerald-600' },
          { icon: Zap, label: 'Electricity', color: 'bg-amber-50 text-amber-600' },
          { icon: Send, label: 'To Contact', color: 'bg-blue-50 text-blue-600' },
          { icon: Receipt, label: 'History', color: 'bg-purple-50 text-purple-600' },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className={`${item.color} p-3 rounded-2xl shadow-sm hover:scale-105 transition-transform cursor-pointer`}>
              <item.icon size={22} />
            </div>
            <span className="text-[10px] font-bold text-slate-500 uppercase text-center leading-tight">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Transactions */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Recent Transactions</h3>
          <button className="text-indigo-600 text-xs font-bold">See All</button>
        </div>
        
        <div className="space-y-3">
          {transactions.map(tx => (
            <div key={tx.id} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between hover:border-indigo-100 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${tx.amount > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                  <CreditCard size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{tx.memberName}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">{tx.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-black text-sm ${tx.status === 'SUCCESS' ? 'text-slate-900' : 'text-slate-400'}`}>
                  ₹{tx.amount.toLocaleString()}
                </p>
                <p className={`text-[10px] font-bold uppercase tracking-widest ${
                  tx.status === 'SUCCESS' ? 'text-emerald-500' : 'text-amber-500'
                }`}>
                  {tx.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security Tag */}
      <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-3 border border-slate-200/50">
        <ShieldCheck className="text-slate-400" size={24} />
        <div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Secure Payments</p>
          <p className="text-[10px] text-slate-500">All transactions are secured with 256-bit encryption and UPI standard protocols.</p>
        </div>
      </div>
    </div>
  );
};

export default PaymentSystem;
