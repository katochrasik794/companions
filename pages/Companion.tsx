
import React from 'react';
import Typewriter from '../components/Typewriter';
import { IndianRupee, Clock, ShieldCheck, HeartPulse, UserPlus, Star, CheckCircle, XCircle } from 'lucide-react';

const Companion: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto py-12 flex flex-col gap-24">
      <header className="text-center md:text-left space-y-6">
        <span className="text-purple-600 font-black uppercase tracking-[0.3em] text-xs">Join Our Force</span>
        <h1 className="text-5xl md:text-7xl font-black dark:text-white text-zinc-900 leading-tight">
          <Typewriter text="Empower Others." speed={80} />
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-xl font-medium">Turn your empathy into a profession. Join India's safest platform.</p>
      </header>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: <IndianRupee size={32} />, label: 'Revenue', value: '₹50,000+', sub: 'Average Potential Monthly' },
          { icon: <Clock size={32} />, label: 'Freedom', value: 'Own Hours', sub: 'Total schedule autonomy' },
          { icon: <Star size={32} />, label: 'Impact', value: 'Wellness', sub: 'Fighting the loneliness epidemic' }
        ].map((stat, i) => (
          <div key={i} className="p-10 rounded-[3rem] bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-xl flex flex-col items-center text-center space-y-4 hover:border-purple-500/30 transition-all group">
            <div className="p-5 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-3xl mb-2 group-hover:scale-110 transition-transform shadow-sm">
              {stat.icon}
            </div>
            <div className="text-zinc-400 text-xs font-black uppercase tracking-[0.2em]">{stat.label}</div>
            <div className="text-4xl font-black dark:text-white text-zinc-900">{stat.value}</div>
            <div className="text-sm text-zinc-500 font-medium leading-relaxed">{stat.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Guidelines */}
        <section className="space-y-10">
          <h2 className="text-4xl font-black dark:text-white text-zinc-900">Professional Etiquette</h2>
          <div className="space-y-6">
            <div className="p-8 rounded-[2.5rem] bg-green-50 dark:bg-green-900/10 border border-green-100 dark:border-green-800/20 space-y-6">
              <h4 className="flex items-center gap-3 font-black text-green-700 dark:text-green-500 text-xl uppercase tracking-tighter"><CheckCircle size={28}/> The Companion Way</h4>
              <ul className="space-y-4 text-lg font-medium text-green-900/70 dark:text-green-400/80">
                <li className="flex gap-3"><span>•</span> Active listening and real empathy.</li>
                <li className="flex gap-3"><span>•</span> Strictly platonic and respectful.</li>
                <li className="flex gap-3"><span>•</span> Absolute punctuality for all calls.</li>
                <li className="flex gap-3"><span>•</span> Choosing safe, verified public locations.</li>
              </ul>
            </div>
            <div className="p-8 rounded-[2.5rem] bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-800/20 space-y-6">
              <h4 className="flex items-center gap-3 font-black text-red-700 dark:text-red-500 text-xl uppercase tracking-tighter"><XCircle size={28}/> Prohibited Actions</h4>
              <ul className="space-y-4 text-lg font-medium text-red-900/70 dark:text-red-400/80">
                <li className="flex gap-3"><span>•</span> Any romantic or sexual engagement.</li>
                <li className="flex gap-3"><span>•</span> Sharing private contact outside app.</li>
                <li className="flex gap-3"><span>•</span> Taking payments directly/cash.</li>
                <li className="flex gap-3"><span>•</span> Violating user privacy or boundaries.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Application Process */}
        <section className="space-y-10">
          <h2 className="text-4xl font-black dark:text-white text-zinc-900">Onboarding Path</h2>
          <div className="space-y-12 relative before:absolute before:left-6 before:top-6 before:bottom-6 before:w-1 before:bg-zinc-100 dark:before:bg-zinc-800">
            {[
              { title: 'Profile Curation', desc: 'Craft a profile that highlights your empathy, hobbies, and listening skills.' },
              { title: 'ID Verification', desc: 'Mandatory Government-ID upload for our deep security background check.' },
              { title: 'Screening Interview', desc: 'A virtual 15-minute sync with our trust & safety team to assess EQ.' },
              { title: 'Activation', desc: 'Welcome to the network. Start accepting requests immediately.' }
            ].map((step, i) => (
              <div key={i} className="relative pl-16 group">
                <div className="absolute left-0 top-0 w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white flex items-center justify-center font-black text-xl shadow-md group-hover:bg-purple-600 group-hover:text-white transition-all">
                  {i + 1}
                </div>
                <h4 className="font-black dark:text-white text-zinc-900 text-2xl mb-2">{step.title}</h4>
                <p className="text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* CTA section */}
      <div className="bg-zinc-950 p-12 md:p-24 rounded-[4rem] text-center text-white space-y-10 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-transparent pointer-events-none" />
        <h3 className="text-4xl md:text-6xl font-black relative z-10">Start your impact journey.</h3>
        <p className="text-zinc-400 max-w-2xl mx-auto text-xl font-medium relative z-10">Applications are reviewed daily. Join the most respected companionship network in the country.</p>
        <button className="bg-white text-zinc-950 font-black py-6 px-16 rounded-[2rem] shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-4 mx-auto text-2xl relative z-10 group">
          <UserPlus size={32} className="group-hover:rotate-12 transition-transform" /> Apply Today
        </button>
      </div>
    </div>
  );
};

export default Companion;
