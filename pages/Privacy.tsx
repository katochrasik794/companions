
import React from 'react';
import Typewriter from '../components/Typewriter';
import { Lock, EyeOff, Database, ShieldCheck } from 'lucide-react';

const Privacy: React.FC = () => {
  return (
    <div className="p-6 flex flex-col gap-6 pb-20">
      <header>
        <h1 className="text-3xl font-bold dark:text-white">
          <Typewriter text="Your Privacy Matters." />
        </h1>
        <p className="text-gray-500 text-sm mt-2">Compliance with DPDP Act 2023</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        {[
          { icon: <Lock />, title: 'Encrypted', color: 'text-blue-500' },
          { icon: <EyeOff />, title: 'No Tracking', color: 'text-purple-500' },
          { icon: <Database />, title: 'Secure Storage', color: 'text-indigo-500' },
          { icon: <ShieldCheck />, title: 'KYC Verified', color: 'text-green-500' }
        ].map((item, i) => (
          <div key={i} className="p-4 rounded-2xl bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 text-center">
            <div className={`${item.color} mb-2 flex justify-center`}>{item.icon}</div>
            <span className="text-xs font-bold dark:text-white uppercase tracking-wider">{item.title}</span>
          </div>
        ))}
      </div>

      <section className="space-y-6 text-gray-700 dark:text-gray-300">
        <div>
          <h2 className="text-xl font-bold dark:text-white mb-3">Data Collection</h2>
          <p className="text-sm leading-relaxed">
            We collect basic profile information (Name, Email, Phone) and Government ID for mandatory KYC verification. This data is used solely for safety and security.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold dark:text-white mb-3">No Data Resale</h2>
          <p className="text-sm leading-relaxed">
            We pledge to <span className="text-purple-600 font-bold underline">never sell your personal data</span> to third-party advertisers or brokers. Your information is your property.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold dark:text-white mb-3">KYC Handling</h2>
          <p className="text-sm leading-relaxed">
            Your ID proofs are stored in an encrypted vault and are only accessible by our senior moderation team in case of an reported incident.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold dark:text-white mb-3">Deletion Right</h2>
          <p className="text-sm leading-relaxed">
            Under the Digital Personal Data Protection (DPDP) Act, you have the right to request full deletion of your account and associated data at any time.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
