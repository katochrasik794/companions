
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Home, DollarSign, Shield, FileText, Lock, Heart, MessageCircle, AlertTriangle, Instagram, Twitter, Facebook } from 'lucide-react';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, isDarkMode, toggleTheme }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: 'Home', path: '/', icon: <Home size={18} /> },
    { name: 'Pricing', path: '/pricing', icon: <DollarSign size={18} /> },
    { name: 'Safety', path: '/safety', icon: <Shield size={18} /> },
    { name: 'Companion', path: '/companion', icon: <Heart size={18} /> },
    { name: 'Support', path: '/support', icon: <MessageCircle size={18} /> },
  ];

  const handleLinkClick = (path: string) => {
    navigate(path);
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-200 overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/" className="text-xl md:text-2xl font-bold flex items-center gap-1 group">
              <span className="text-purple-600">Companion</span>
              <span className="text-indigo-500 font-black">X</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-5">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-xs lg:text-sm font-bold transition-all hover:text-purple-600 ${
                    location.pathname === item.path ? 'text-purple-600 underline underline-offset-4' : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:ring-1 hover:ring-purple-500/20 transition-all shadow-sm"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 transition-colors shadow-sm"
              aria-label="Open Sidebar"
            >
              <Menu size={20} />
            </button>
            <button className="hidden sm:block px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-purple-600/20 transition-all hover:scale-[1.02] active:scale-95 ml-2">
              Login
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 py-6 md:py-8">
        {children}
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsSidebarOpen(false)}
      />

      {/* Mobile Sidebar Drawer */}
      <aside
        className={`fixed top-0 left-0 h-full w-[70%] sm:w-[320px] z-[60] bg-white dark:bg-zinc-900 shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 h-full flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <Link to="/" onClick={() => setIsSidebarOpen(false)} className="text-xl font-bold flex items-center gap-1">
              <span className="text-purple-600">Companion</span>
              <span className="text-indigo-500 font-black">X</span>
            </Link>
            <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full">
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 flex flex-col gap-1">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleLinkClick(item.path)}
                className={`flex items-center gap-4 p-3 rounded-xl transition-all ${
                  location.pathname === item.path
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-purple-50 dark:hover:bg-purple-950/20 font-medium'
                }`}
              >
                {item.icon}
                <span className="font-bold text-sm">{item.name}</span>
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-zinc-100 dark:border-zinc-800">
            <div className="flex justify-center gap-6 text-zinc-400 mb-4">
               <Twitter size={18} /> <Instagram size={18} /> <Facebook size={18} />
            </div>
            <p className="text-center text-[10px] text-zinc-500 uppercase tracking-widest font-black">CompanionX v2.0</p>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Layout;
