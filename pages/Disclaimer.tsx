
import React from 'react';
import Typewriter from '../components/Typewriter';
import { AlertTriangle, Info, Gavel } from 'lucide-react';

const Disclaimer: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 pb-10">
      <header className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-black dark:text-white leading-tight">
          <Typewriter text="Legal Disclaimer." speed={60} />
        </h1>
        <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">CompanionX Legal Dept.</p>
      </header>

      <div className="p-6 rounded-2xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800/30 flex flex-col gap-3">
        <div className="flex items-center gap-2 text-amber-700 dark:text-amber-500 font-black text-sm uppercase">
          <AlertTriangle size={18} /> Warning
        </div>
        <p className="text-sm text-amber-900 dark:text-zinc-300 leading-relaxed font-medium">
          CompanionX acts solely as a technological facilitator between independent parties (User and Companion).
        </p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-zinc-700 dark:text-zinc-400">
        <div className="flex gap-4 p-5 bg-zinc-50 dark:bg-zinc-900 rounded-xl border border-zinc-100 dark:border-zinc-800">
          <Gavel className="shrink-0 text-purple-600" size={20} />
          <div>
            <h3 className="font-black dark:text-white text-zinc-900 mb-2 uppercase text-xs tracking-tight">Facilitator Status</h3>
            <p className="leading-relaxed opacity-90 text-xs">
              We do not guarantee the quality or outcome of any session. The platform provides tools for matching, but the interaction remains peer-to-peer.
            </p>
          </div>
        </div>

        <div className="flex gap-4 p-5 bg-zinc-50 dark:bg-zinc-900 rounded-xl border border-zinc-100 dark:border-zinc-800">
          <Info className="shrink-0 text-purple-600" size={20} />
          <div>
            <h3 className="font-black dark:text-white text-zinc-900 mb-2 uppercase text-xs tracking-tight">Assumption of Risk</h3>
            <p className="leading-relaxed opacity-90 text-xs">
              Users assume all risks associated with meeting strangers. While KYC is in place, it is not a 100% guarantee of safety.
            </p>
          </div>
        </div>

        <div className="md:col-span-2 flex gap-4 p-6 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/20">
          <AlertTriangle className="shrink-0 text-red-600" size={24} />
          <div>
            <h3 className="font-black dark:text-red-600 text-zinc-900 mb-2 uppercase text-xs tracking-tight">Non-Medical Platform</h3>
            <p className="leading-relaxed text-xs font-medium text-red-800 dark:text-red-400/80">
              CompanionX is NOT a therapy or psychiatric service. Our companions are NOT licensed medical professionals. For medical emergencies or acute mental crises, please contact emergency services or professional clinics.
            </p>
          </div>
        </div>
      </section>

      <div className="pt-8 mt-4 border-t border-zinc-100 dark:border-zinc-800 text-center">
        <p className="text-[10px] opacity-40 uppercase font-black tracking-widest">
          CompanionX Tech Private Limited © 2024
        </p>
      </div>
    </div>
  );
};

export default Disclaimer;
