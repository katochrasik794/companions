
import React from 'react';
import { Link } from 'react-router-dom';
import Typewriter from '../components/Typewriter';
import HeroSlider from '../components/HeroSlider';
import { 
  ShieldCheck, Heart, ArrowRight, Zap, Star, 
  PlayCircle, Users, Quote, Camera, MapPin, Sparkles, Smile, Smartphone, Apple
} from 'lucide-react';

const Landing: React.FC = () => {
  const heroImages = [
    'https://images.unsplash.com/photo-1521791136064-7986c295944c?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?q=80&w=2070&auto=format&fit=crop'
  ];

  const moments = [
    { url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=800&auto=format&fit=crop', title: 'Coffee & Chat', location: 'Mumbai' },
    { url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop', title: 'Museum Walks', location: 'Delhi' },
    { url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop', title: 'Park Evenings', location: 'Bangalore' },
    { url: 'https://images.unsplash.com/photo-1531545517296-1661c126c11a?q=80&w=800&auto=format&fit=crop', title: 'Study Buddy', location: 'Pune' }
  ];

  const testimonials = [
    { name: "Rahul S.", role: "Software Engineer", text: "Moving to a new city was lonely until I found CompanionX. My companion helped me discover the local culture without the pressure of dating.", avatar: "https://i.pravatar.cc/150?u=rahul" },
    { name: "Ananya K.", role: "Graphic Designer", text: "The vetting process is what sold me. I felt 100% safe meeting my companion for a movie. It's truly a platonic safe haven.", avatar: "https://i.pravatar.cc/150?u=ananya" },
    { name: "Vikram J.", role: "Student", text: "I just needed someone to talk to about my career stress. My companion was such a great listener. Highly recommend.", avatar: "https://i.pravatar.cc/150?u=vikram" }
  ];

  return (
    <div className="flex flex-col gap-24 md:gap-40 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[700px] md:min-h-[850px] flex flex-col items-center justify-center text-center px-6 overflow-hidden rounded-[4rem] shadow-2xl bg-zinc-950 py-24 md:py-32">
        <HeroSlider images={heroImages} />
        
        <div className="relative z-10 space-y-10 max-w-5xl px-4">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 mb-4 animate-bounce-slow">
            <Sparkles className="text-yellow-400" size={20} />
            <span className="text-white text-xs md:text-sm font-black uppercase tracking-[0.3em]">Premium Platonic Connections</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-black text-white leading-[0.9] drop-shadow-2xl">
            <Typewriter text="Human Presence, Reimagined." speed={75} />
          </h1>
          
          <p className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto drop-shadow-lg font-medium leading-relaxed">
            The world's first legally compliant companion platform. Connect with vetted humans for real, meaningful, and safe support.
          </p>

          {/* Store Buttons */}
          <div className="flex flex-wrap gap-6 justify-center pt-8">
            <button className="flex items-center gap-4 bg-white text-black px-8 py-4 rounded-[1.5rem] hover:scale-105 transition-all shadow-2xl font-black group">
              <Smartphone size={32} className="group-hover:rotate-12 transition-transform" />
              <div className="text-left">
                <div className="text-[10px] uppercase opacity-70 leading-none tracking-widest">Get it on</div>
                <div className="text-xl leading-tight">Google Play</div>
              </div>
            </button>
            <button className="flex items-center gap-4 bg-white text-black px-8 py-4 rounded-[1.5rem] hover:scale-105 transition-all shadow-2xl font-black group">
              <Apple size={32} className="group-hover:rotate-[-12deg] transition-transform" />
              <div className="text-left">
                <div className="text-[10px] uppercase opacity-70 leading-none tracking-widest">Download on the</div>
                <div className="text-xl leading-tight">App Store</div>
              </div>
            </button>
          </div>

          <div className="pt-10">
            <Link to="/pricing" className="text-white/60 hover:text-white transition-colors text-sm font-bold uppercase tracking-[0.3em] flex items-center justify-center gap-2">
              Learn about our memberships <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Quick View */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 px-4">
        {[
          { icon: <Users className="text-purple-500" size={32} />, label: 'Verified Friends', value: '10,000+' },
          { icon: <Heart className="text-red-500" size={32} />, label: 'Connections Made', value: '50,000+' },
          { icon: <ShieldCheck className="text-green-500" size={32} />, label: 'Safety Verified', value: '100%' },
          { icon: <Star className="text-yellow-500" size={32} />, label: 'Avg Rating', value: '4.9/5' }
        ].map((stat, i) => (
          <div key={i} className="p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 flex flex-col items-center text-center gap-4 shadow-sm hover:shadow-xl transition-all">
            <div className="mb-2 p-4 bg-white dark:bg-zinc-800 rounded-2xl">{stat.icon}</div>
            <div className="text-3xl font-black dark:text-white">{stat.value}</div>
            <div className="text-[11px] text-zinc-400 uppercase font-black tracking-widest">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Value Proposition */}
      <section className="space-y-20">
        <div className="text-center space-y-6">
          <span className="text-purple-600 font-black uppercase tracking-[0.4em] text-xs">Authentic Support</span>
          <h2 className="text-5xl md:text-7xl font-black dark:text-white text-zinc-900 leading-tight">Built for Real Life.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { icon: <ShieldCheck size={40} />, title: 'Deep KYC Verification', desc: 'We verify identity and social standing to ensure a premium, safe ecosystem for all users.' },
            { icon: <Smile size={40} />, title: 'Emotional EQ Trained', desc: 'Our companions are selected for their active listening and empathetic dialogue skills.' },
            { icon: <MapPin size={40} />, title: 'Curated Meetup Spots', desc: 'Access our vetted directory of safe, public locations for your meetings across major cities.' }
          ].map((f, i) => (
            <div key={i} className="group p-12 rounded-[3rem] bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">
              <div className="p-6 rounded-2xl bg-white dark:bg-zinc-800 text-purple-600 dark:text-purple-400 h-fit w-fit mb-10 group-hover:rotate-6 transition-all shadow-md">
                {f.icon}
              </div>
              <h3 className="font-black dark:text-white text-zinc-900 text-2xl mb-5 leading-tight">{f.title}</h3>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium text-lg">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Moments Gallery */}
      <section className="space-y-16">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8">
          <div className="space-y-6">
            <span className="text-purple-600 font-black uppercase tracking-[0.4em] text-xs">Life Captured</span>
            <h2 className="text-5xl md:text-7xl font-black dark:text-white">Experience Connection.</h2>
          </div>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-md font-medium text-xl leading-relaxed">Real human stories captured in everyday settings. Purely platonic support when you need it most.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {moments.map((moment, i) => (
            <div key={i} className="group relative h-[500px] overflow-hidden rounded-[3rem] shadow-2xl border border-white/10">
              <img src={moment.url} alt={moment.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-purple-400 text-xs font-black uppercase tracking-widest flex items-center gap-2 mb-2">
                  <MapPin size={16} /> {moment.location}
                </span>
                <h4 className="text-white text-3xl font-black">{moment.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-zinc-950 rounded-[5rem] p-16 md:p-32 space-y-24 border border-zinc-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full" />
        <div className="text-center space-y-6 relative z-10">
          <Quote className="text-purple-600 mx-auto mb-8 animate-pulse" size={64} />
          <h2 className="text-5xl md:text-8xl font-black text-white">Community Love.</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
          {testimonials.map((t, i) => (
            <div key={i} className="p-12 rounded-[3.5rem] bg-white/5 border border-white/10 backdrop-blur-xl flex flex-col justify-between h-full group hover:border-purple-600/50 transition-all hover:scale-105">
              <p className="text-zinc-300 italic text-xl leading-relaxed mb-10">"{t.text}"</p>
              <div className="flex items-center gap-6">
                <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-3xl object-cover grayscale group-hover:grayscale-0 transition-all shadow-xl" />
                <div>
                  <div className="text-white font-black text-xl">{t.name}</div>
                  <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Documentary / Video Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-10">
          <span className="text-purple-600 font-black uppercase tracking-[0.4em] text-xs">Bridge the gap</span>
          <h2 className="text-5xl md:text-7xl font-black dark:text-white">See the Impact.</h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-2xl font-medium leading-relaxed">
            In a digital world, we restore physical presence. Watch how CompanionX is changing lives across India.
          </p>
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-6 text-zinc-600 dark:text-zinc-300 font-bold text-xl">
              <div className="p-4 bg-purple-100 dark:bg-purple-900/30 rounded-2xl"><Zap size={28} className="text-purple-600" /></div>
              Instant match verification
            </div>
            <div className="flex items-center gap-6 text-zinc-600 dark:text-zinc-300 font-bold text-xl">
              <div className="p-4 bg-purple-100 dark:bg-purple-900/30 rounded-2xl"><ShieldCheck size={28} className="text-purple-600" /></div>
              SOS safety monitoring
            </div>
          </div>
        </div>
        <div className="relative group cursor-pointer aspect-video rounded-[4rem] overflow-hidden shadow-2xl bg-zinc-800 border-[10px] border-zinc-900 shadow-purple-900/10">
          <img 
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1200&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-[1.5s]" 
            alt="Watch our Story"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="p-10 bg-white/20 backdrop-blur-3xl rounded-full shadow-2xl group-hover:scale-110 transition-transform border border-white/30">
              <PlayCircle size={80} className="text-white" fill="white" />
            </div>
          </div>
          <div className="absolute bottom-10 left-10 right-10 p-8 glass rounded-[2rem] flex items-center justify-between">
            <span className="text-white font-black text-lg uppercase tracking-widest">Story: Finding Hope</span>
            <span className="text-white/60 text-sm font-bold">4:20 MIN</span>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section>
        <div className="bg-gradient-to-br from-purple-800 via-indigo-950 to-zinc-950 p-20 md:p-40 rounded-[5rem] text-white shadow-2xl relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="relative z-10 space-y-12 max-w-4xl mx-auto">
            <h3 className="text-6xl md:text-9xl font-black leading-tight tracking-tighter">Don't Walk Alone.</h3>
            <p className="text-2xl md:text-3xl opacity-90 leading-relaxed font-medium">Join 50,000+ humans who have rediscovered the joy of simple, pressure-free companionship.</p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center pt-8">
              <Link to="/pricing" className="bg-white text-purple-900 font-black py-8 px-20 rounded-[2.5rem] hover:bg-zinc-100 hover:scale-105 transition-all shadow-2xl text-3xl active:scale-95">
                Join Now
              </Link>
              <Link to="/support" className="px-20 py-8 border-4 border-white/20 rounded-[2.5rem] font-black text-3xl hover:bg-white/10 transition-all">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
