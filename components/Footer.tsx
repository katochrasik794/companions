
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Mail, ShieldCheck } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-zinc-50 dark:bg-zinc-900/50 border-t border-zinc-200 dark:border-zinc-800 py-16 transition-colors">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="text-2xl font-bold flex items-center gap-1">
            <span className="text-purple-600">Companion</span>
            <span className="text-indigo-500 font-black">X</span>
          </Link>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed max-w-xs">
            The leading platform for emotional support and platonic companionship. Your well-being, our priority.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white dark:bg-zinc-800 rounded-xl shadow-sm hover:text-purple-600 transition-colors"><Twitter size={18} /></a>
            <a href="#" className="p-2 bg-white dark:bg-zinc-800 rounded-xl shadow-sm hover:text-purple-600 transition-colors"><Instagram size={18} /></a>
            <a href="#" className="p-2 bg-white dark:bg-zinc-800 rounded-xl shadow-sm hover:text-purple-600 transition-colors"><Facebook size={18} /></a>
          </div>
        </div>

        <div>
          <h5 className="font-bold text-zinc-900 dark:text-white uppercase tracking-widest text-xs mb-6">Explore</h5>
          <ul className="space-y-4 text-sm text-zinc-500 dark:text-zinc-400">
            <li><Link to="/" className="hover:text-purple-600 transition-colors">Find a Friend</Link></li>
            <li><Link to="/pricing" className="hover:text-purple-600 transition-colors">Membership</Link></li>
            <li><Link to="/companion" className="hover:text-purple-600 transition-colors">Become a Companion</Link></li>
            <li><Link to="/safety" className="hover:text-purple-600 transition-colors">Safety Guide</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold text-zinc-900 dark:text-white uppercase tracking-widest text-xs mb-6">Support</h5>
          <ul className="space-y-4 text-sm text-zinc-500 dark:text-zinc-400">
            <li><Link to="/support" className="hover:text-purple-600 transition-colors">Help Center</Link></li>
            <li><Link to="/support" className="hover:text-purple-600 transition-colors">Contact Us</Link></li>
            <li><Link to="/safety" className="hover:text-purple-600 transition-colors">Reporting Tool</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold text-zinc-900 dark:text-white uppercase tracking-widest text-xs mb-6">Legal</h5>
          <ul className="space-y-4 text-sm text-zinc-500 dark:text-zinc-400">
            <li><Link to="/privacy" className="hover:text-purple-600 transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-purple-600 transition-colors">Terms of Service</Link></li>
            <li><Link to="/disclaimer" className="hover:text-purple-600 transition-colors">Disclaimer</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs text-zinc-400">© 2024 CompanionX Tech. All rights reserved.</p>
        <div className="flex items-center gap-2 text-zinc-400 text-xs font-bold uppercase tracking-tighter">
          <ShieldCheck size={16} className="text-green-500" /> Vetted Platform
        </div>
      </div>
    </footer>
  );
};

export default Footer;
