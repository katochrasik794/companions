
import React from 'react';
import Typewriter from '../components/Typewriter';
import { ShieldAlert, Cpu, CheckCircle, Flag, PhoneCall } from 'lucide-react';

const Safety: React.FC = () => {
  return (
    <div className="p-6 flex flex-col gap-8 pb-20">
      <header>
        <h1 className="text-3xl font-bold dark:text-white">
          <Typewriter text="Safe & Secure." />
        </h1>
        <p className="text-gray-500 text-sm mt-2">Our multi-layered safety protocol.</p>
      </header>

      <div className="space-y-4">
        {[
          { icon: <Cpu />, title: 'AI Chat Moderation', desc: 'Our AI flags harmful language, harassment, and personal info exchange in real-time.' },
          { icon: <CheckCircle />, title: 'Manual KYC Check', desc: 'Every companion profile is manually reviewed by our security team before going live.' },
          { icon: <Flag />, title: 'Instant Report', desc: 'A dedicated SOS button in the app lets you report suspicious behavior immediately.' },
          { icon: <ShieldAlert />, title: 'Zero-Tolerance', desc: 'Lifetime bans for any policy violations related to romantic or illegal requests.' }
        ].map((item, i) => (
          <div key={i} className="flex gap-4 p-5 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-gray-100 dark:border-zinc-800">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-2xl h-fit">
              {item.icon}
            </div>
            <div>
              <h3 className="font-bold dark:text-white mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-8 bg-gradient-to-br from-black to-purple-900 rounded-3xl text-white">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <PhoneCall size={20} className="text-purple-400" /> Emergency Support
        </h3>
        <p className="text-sm opacity-80 mb-6 leading-relaxed">
          While on a meetup, your location is shared with our safety monitoring team (optional). In case of emergency, use the SOS trigger.
        </p>
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-white/10 rounded-xl text-xs border border-white/20">ISO 27001 Certified</div>
          <div className="px-4 py-2 bg-white/10 rounded-xl text-xs border border-white/20">SOC2 Type II</div>
        </div>
      </div>
    </div>
  );
};

export default Safety;
