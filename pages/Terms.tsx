
import React from 'react';
import Typewriter from '../components/Typewriter';

const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 pb-10">
      <header className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-black dark:text-white">
          <Typewriter text="Terms of Service." speed={60} />
        </h1>
        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Effective: Oct 2024</p>
      </header>

      <section className="space-y-8 text-zinc-700 dark:text-zinc-400">
        <div className="p-5 rounded-2xl bg-red-50 dark:bg-red-900/10 border-l-4 border-red-500 shadow-sm">
          <h2 className="font-black text-red-800 dark:text-red-500 mb-1 uppercase text-xs tracking-tight">Strict Platonic Policy</h2>
          <p className="text-[11px] text-red-700 dark:text-red-400 leading-relaxed font-bold">
            CompanionX is a platform for platonic friendship. Any solicitation of sexual or romantic activity is a direct violation of these terms and will result in a lifetime ban.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-base font-black dark:text-white text-zinc-900 mb-3 uppercase tracking-tight">1. Marketplace Role</h2>
            <p className="text-xs leading-relaxed opacity-90">
              We provide a matching infrastructure. Companions are independent users, not employees of CompanionX.
            </p>
          </div>

          <div>
            <h2 className="text-base font-black dark:text-white text-zinc-900 mb-3 uppercase tracking-tight">2. User Conduct</h2>
            <p className="text-xs leading-relaxed opacity-90">
              Meetings must be in public. Users are responsible for their safety. Sharing sensitive address data is discouraged.
            </p>
          </div>

          <div>
            <h2 className="text-base font-black dark:text-white text-zinc-900 mb-3 uppercase tracking-tight">3. Payments</h2>
            <p className="text-xs leading-relaxed opacity-90">
              All billing is in-app. Off-platform payments are prohibited and void all safety guarantees.
            </p>
          </div>

          <div>
            <h2 className="text-base font-black dark:text-white text-zinc-900 mb-3 uppercase tracking-tight">4. Liability</h2>
            <p className="text-xs leading-relaxed opacity-90">
              CompanionX is not liable for disputes or incidents occurring during peer-to-peer meetups. Interactions are at your own risk.
            </p>
          </div>
        </div>

        <div className="pt-10 border-t border-zinc-100 dark:border-zinc-800">
          <p className="text-[10px] text-center text-zinc-400 uppercase font-black tracking-widest">
            Submission of any booking implies agreement to these rules.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Terms;
