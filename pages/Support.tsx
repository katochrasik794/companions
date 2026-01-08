
import React, { useState } from 'react';
import Typewriter from '../components/Typewriter';
import { Search, Mail, Phone, ChevronDown, ChevronUp } from 'lucide-react';

const Support: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    { q: 'Is this a dating app?', a: 'Absolutely not. Aayaamx Tech is for platonic emotional support and companionship only.' },
    { q: 'Can I cancel my booking?', a: 'Yes, full refunds are available for cancellations made at least 24 hours in advance.' },
    { q: 'How are companions vetted?', a: 'We require Government ID (Aadhar/PAN) and conduct a brief social media background check.' },
    { q: 'What happens if a companion misbehaves?', a: 'Use the "Report" button. We take immediate action, including bans and legal reporting.' }
  ];

  return (
    <div className="p-6 flex flex-col gap-8 pb-20">
      <header>
        <h1 className="text-3xl font-bold dark:text-white">
          <Typewriter text="Help Center." />
        </h1>
        <div className="mt-6 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search help topics..." 
            className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm outline-none focus:ring-2 focus:ring-purple-500/50 transition-all dark:text-white"
          />
        </div>
      </header>

      {/* FAQ Accordion */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold dark:text-white mb-2">Common Questions</h2>
        {faqs.map((faq, i) => (
          <div key={i} className="border border-gray-100 dark:border-zinc-800 rounded-2xl overflow-hidden">
            <button 
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              className="w-full flex items-center justify-between p-5 bg-white dark:bg-zinc-900 text-left"
            >
              <span className="font-semibold text-sm dark:text-gray-200">{faq.q}</span>
              {openFaq === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {openFaq === i && (
              <div className="p-5 bg-gray-50 dark:bg-zinc-900/50 text-sm text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-zinc-800">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </section>

      {/* Contact Form */}
      <section className="p-6 rounded-3xl bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 space-y-4">
        <h2 className="text-xl font-bold dark:text-white">Direct Message</h2>
        <div className="space-y-3">
          <input type="text" placeholder="Your Name" className="w-full p-4 rounded-xl bg-white dark:bg-black border border-gray-200 dark:border-zinc-700 text-sm outline-none dark:text-white" />
          <input type="email" placeholder="Email Address" className="w-full p-4 rounded-xl bg-white dark:bg-black border border-gray-200 dark:border-zinc-700 text-sm outline-none dark:text-white" />
          <textarea placeholder="How can we help?" rows={4} className="w-full p-4 rounded-xl bg-white dark:bg-black border border-gray-200 dark:border-zinc-700 text-sm outline-none dark:text-white resize-none" />
          <button className="w-full bg-purple-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-500/20 active:scale-95 transition-all">
            Send Message
          </button>
        </div>
      </section>

      <div className="flex justify-center gap-8 pt-4">
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 flex items-center justify-center">
            <Mail size={20} />
          </div>
          <span className="text-[10px] uppercase font-bold text-gray-400">support@aayaamx.tech</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 flex items-center justify-center">
            <Phone size={20} />
          </div>
          <span className="text-[10px] uppercase font-bold text-gray-400">+91 1800-456-7890</span>
        </div>
      </div>
    </div>
  );
};

export default Support;
