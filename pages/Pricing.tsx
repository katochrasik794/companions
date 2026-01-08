
import React from 'react';
import Typewriter from '../components/Typewriter';
import { Check, Info, AlertCircle, Rocket, Shield, Star } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-12 py-8">
      <header className="text-center space-y-4">
        <span className="text-purple-600 font-black uppercase tracking-[0.3em] text-xs">Premium Membership</span>
        <h1 className="text-4xl md:text-7xl font-black dark:text-white text-zinc-900 leading-tight">
          <Typewriter text="Transparent Pricing." speed={70} />
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto font-medium">Investing in authentic human connection and absolute platform safety.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mt-8">
        {/* Free Plan */}
        <div className="p-10 rounded-[3rem] bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-xl space-y-8 flex flex-col transition-all hover:-translate-y-2">
          <div className="space-y-6">
            <div className="p-4 bg-white dark:bg-zinc-800 rounded-2xl w-fit shadow-sm text-zinc-400">
              <Shield size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-black dark:text-white text-zinc-900">Basic User</h3>
              <p className="text-zinc-500 font-bold mt-1 uppercase text-[10px] tracking-widest">Pay As You Go</p>
            </div>
            <div className="text-5xl font-black dark:text-white text-zinc-900">₹0<span className="text-sm font-bold text-zinc-400">/mo</span></div>
            <ul className="space-y-4 pt-4">
              {['Standard Matching', 'Standard Support', 'Core Safety Features'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-base font-semibold text-zinc-600 dark:text-zinc-400">
                  <Check size={20} className="text-green-500 shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-auto pt-8">
            <button className="w-full py-4 border-2 border-purple-600 text-purple-600 font-black rounded-2xl hover:bg-purple-50 transition-all text-sm uppercase tracking-widest">Default Plan</button>
          </div>
        </div>

        {/* Elite Membership */}
        <div className="relative group">
          <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-[3.5rem] blur-xl opacity-20 group-hover:opacity-40 transition duration-500"></div>
          <div className="relative p-12 rounded-[3rem] bg-zinc-950 text-white shadow-2xl space-y-10 flex flex-col h-full border border-zinc-800">
            <div className="flex justify-between items-center">
              <div className="p-4 bg-purple-600 rounded-2xl w-fit shadow-lg shadow-purple-600/30">
                <Rocket size={32} />
              </div>
              <span className="px-5 py-2 bg-purple-600 text-[10px] font-black uppercase tracking-widest rounded-full">Most Popular</span>
            </div>
            <div>
              <h3 className="text-3xl font-black">Elite Member</h3>
              <p className="text-zinc-400 font-bold mt-1 uppercase text-[10px] tracking-widest">Premium Connection</p>
            </div>
            <div className="text-6xl font-black">₹299<span className="text-lg font-bold text-zinc-600">/mo</span></div>
            <ul className="space-y-5 flex-grow">
              {[
                'Unlimited Match Requests',
                'Zero Service Fee (First 5 Slots)',
                'Priority 24/7 Human Help',
                'Advanced Search Filters',
                'Verified Elite Profile Badge'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-base font-semibold text-zinc-300">
                  <div className="bg-purple-600 p-1.5 rounded-full shadow-lg shadow-purple-600/20"><Check size={16} className="text-white" /></div>
                  {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-5 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-2xl shadow-2xl shadow-purple-600/50 transition-all hover:scale-[1.03] active:scale-95 text-lg uppercase tracking-widest">
              Go Elite
            </button>
          </div>
        </div>

        {/* Right Side Info */}
        <div className="flex flex-col gap-8 h-full">
          <div className="p-10 rounded-[3rem] bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-xl flex flex-col flex-grow transition-all hover:-translate-y-2">
            <div className="flex items-center gap-4 mb-6">
              <Star className="text-amber-500 shrink-0" fill="currentColor" size={32} />
              <h4 className="font-black dark:text-white text-zinc-900 text-2xl uppercase tracking-tighter">Session Fees</h4>
            </div>
            <p className="text-zinc-500 dark:text-zinc-400 text-base leading-relaxed mb-8 font-medium">
              To keep the community safe and moderated, we charge a flat <span className="text-purple-600 font-bold underline decoration-2 underline-offset-4">10% Platform Fee</span> on every session.
            </p>
            <div className="space-y-4 pt-8 border-t border-zinc-200 dark:border-zinc-800 mt-auto">
              <div className="flex justify-between text-lg font-bold"><span className="text-zinc-400">Companion Fee (eg)</span><span className="dark:text-white text-zinc-900">₹500</span></div>
              <div className="flex justify-between text-lg text-purple-600 font-black"><span>Platform Service</span><span>+₹50</span></div>
              <div className="flex justify-between text-3xl font-black dark:text-white text-zinc-900 pt-6 border-t-2 border-zinc-200 dark:border-zinc-800"><span>Total</span><span>₹550</span></div>
            </div>
          </div>

          {/* Corrected position for Refund Policy - not in footer! */}
          <div className="p-8 rounded-[2rem] bg-amber-50 dark:bg-amber-900/10 border-2 border-amber-200 dark:border-amber-800/30 flex gap-5 items-start">
            <AlertCircle className="text-amber-600 shrink-0 mt-1" size={24} />
            <div className="space-y-1">
              <h5 className="text-amber-800 dark:text-amber-500 font-black uppercase text-xs tracking-widest">Trust Policy</h5>
              <p className="text-sm text-amber-900/80 dark:text-amber-500/80 leading-relaxed font-bold">
                100% Refund Policy: Cancel any session 24h before for a full refund of platform fees. No hassle.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
