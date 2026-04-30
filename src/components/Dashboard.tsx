import { motion } from 'motion/react';
import { 
  Menu, 
  Bolt, 
  ChevronRight, 
  QrCode, 
  MessageSquareCode, 
  History as HistoryIcon,
  LayoutGrid,
  Zap,
  Battery,
  Wind,
  ShieldAlert
} from 'lucide-react';
import { View } from '../types';

interface DashboardProps {
  onNavigate: (view: View) => void;
  onScan: () => void;
}

export default function Dashboard({ onNavigate, onScan }: DashboardProps) {
  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="sticky top-0 w-full flex justify-between items-center px-10 h-20 z-50 bg-background/60 backdrop-blur-3xl border-b border-white/5 shadow-2xl">
        <div className="flex items-center gap-4">
          <Menu className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-black tracking-tighter text-white uppercase font-sans">AutoFix AI</h1>
        </div>
        
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex gap-8">
            <button onClick={() => onNavigate('dashboard')} className="text-secondary font-bold text-sm tracking-tight border-b-2 border-secondary pb-1">Dashboard</button>
            <button onClick={() => onNavigate('history')} className="text-outline hover:text-white/80 transition-colors text-sm tracking-tight">History</button>
          </nav>
          <div className="w-10 h-10 rounded-full border border-white/10 overflow-hidden cursor-pointer active:scale-95 transition-transform">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="User" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-10 pt-12 space-y-12">
        {/* Dashboard Title Section */}
        <div className="flex justify-between items-end">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <span className="font-label text-[10px] text-secondary uppercase tracking-[0.2em] mb-2 block">System Status: Optimal</span>
            <h2 className="font-display text-5xl font-light text-white tracking-tight">Dashboard</h2>
          </motion.div>
          <div className="glass-card px-6 py-3 rounded-full flex items-center gap-3 border-secondary/20">
            <Bolt className="w-5 h-5 text-secondary fill-secondary" />
            <span className="font-label text-[10px] text-on-surface uppercase tracking-widest">AI Online</span>
          </div>
        </div>

        {/* Scan Vehicle Focus */}
        <section className="flex flex-col items-center justify-center py-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 to-transparent rounded-full blur-[120px] -z-10" />
          
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            className="relative group cursor-pointer"
            onClick={onScan}
          >
            {/* Pulse Rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-secondary/20 animate-pulse-ring" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-secondary/10 animate-pulse-ring [animation-delay:1s]" />
            
            <button className="w-56 h-56 rounded-full glass-card active-glow flex flex-col items-center justify-center gap-4 transition-all duration-300 border-secondary/30 relative z-10 hover:border-secondary/50">
              <QrCode className="w-16 h-16 text-secondary" />
              <span className="font-label text-[10px] tracking-[0.3em] text-white uppercase font-bold">Scan Vehicle</span>
            </button>
          </motion.div>

          <p className="mt-10 text-outline text-center max-w-sm font-sans text-sm leading-relaxed opacity-60">
            Connect your OBD-II adapter or use the camera to initiate a full kinetic diagnostic sweep.
          </p>
        </section>

        {/* Secondary Actions */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            onClick={() => onNavigate('chat')}
            className="glass-card p-8 rounded-3xl group cursor-pointer flex items-center justify-between border-white/5 hover:border-primary/30 transition-all"
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <MessageSquareCode className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-medium text-xl text-white mb-1">Describe Issue</h3>
                <p className="text-outline text-xs">Tell AI what's wrong in your own words</p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-outline group-hover:text-primary group-hover:translate-x-1 transition-all" />
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.01 }}
            onClick={() => onNavigate('history')}
            className="glass-card p-8 rounded-3xl group cursor-pointer flex items-center justify-between border-white/5 hover:border-tertiary/30 transition-all"
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-tertiary/10 flex items-center justify-center">
                <HistoryIcon className="w-8 h-8 text-tertiary" />
              </div>
              <div>
                <h3 className="font-display font-medium text-xl text-white mb-1">History</h3>
                <p className="text-outline text-xs">Review past 24 kinetic diagnostic scans</p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-outline group-hover:text-tertiary group-hover:translate-x-1 transition-all" />
          </motion.div>
        </section>

        {/* Quick Diagnostics Carousel-like List */}
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-display text-2xl font-medium text-white tracking-tight">Quick Diagnostics</h3>
            <button className="text-secondary font-label text-[10px] uppercase tracking-widest hover:underline">View All</button>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-8 -mx-4 px-4 scrollbar-hide snap-x">
            {[
              { title: "Engine Health", icon: <Zap className="text-error" />, status: "Needs Review", color: "error", priority: true },
              { title: "Battery Status", icon: <Battery className="text-secondary" />, status: "Optimal", color: "secondary" },
              { title: "HVAC System", icon: <Wind className="text-primary" />, status: "Ready", color: "primary" },
              { title: "Brake Lining", icon: <ShieldAlert className="text-tertiary" />, status: "Review Soon", color: "tertiary" },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className={`min-w-[280px] glass-card p-6 rounded-[2rem] snap-start hover:bg-white/5 transition-colors cursor-pointer border-l-4 border-l-${item.color}`}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 rounded-xl bg-${item.color}/10`}>
                    {item.icon}
                  </div>
                  {item.priority && (
                    <span className="px-3 py-1 rounded-full bg-error/20 text-error text-[8px] font-bold uppercase tracking-widest border border-error/20">Critical</span>
                  )}
                </div>
                <h4 className="font-display text-lg font-medium text-white mb-2">{item.title}</h4>
                <p className="text-outline text-xs mb-6 opacity-60">Complete system-wide kinetic analysis recommended.</p>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className={`h-full bg-${item.color} ${idx === 0 ? 'w-3/4' : 'w-full'}`} />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Chassis Health Index Section */}
        <section className="glass-card rounded-[2.5rem] p-10 overflow-hidden relative min-h-[320px] flex items-center border-white/5">
          <div className="w-1/2 space-y-6 relative z-10">
            <h3 className="font-display text-2xl font-light text-white tracking-tight leading-snug">
              Chassis Health <br /> <span className="font-bold text-secondary">Index Optimal</span>
            </h3>
            <p className="text-outline text-sm leading-relaxed max-w-sm opacity-60">
              Your vehicle is operating at 94% efficiency. A minor optimization is recommended for the fuel injection system.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="glass-card p-4 rounded-2xl border-white/5 bg-white/[0.02]">
                <span className="text-secondary font-bold text-2xl">94%</span>
                <span className="text-outline text-[10px] uppercase tracking-widest block mt-1">Health Index</span>
              </div>
              <div className="glass-card p-4 rounded-2xl border-white/5 bg-white/[0.02]">
                <span className="text-tertiary font-bold text-2xl">12k</span>
                <span className="text-outline text-[10px] uppercase tracking-widest block mt-1">Mi to Service</span>
              </div>
            </div>
          </div>
          <div className="absolute right-0 top-0 w-2/3 h-full -mr-16">
            <img 
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800" 
              alt="Car" 
              className="w-full h-full object-cover opacity-40 mask-gradient-left" 
            />
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-8 pb-10 pt-4 bg-background/80 backdrop-blur-[40px] rounded-t-[2.5rem] border-t border-white/5 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <button className="nav-item nav-item-active" onClick={() => onNavigate('dashboard')}>
          <LayoutGrid className="w-6 h-6 mb-1" />
          <span className="font-label text-[8px] uppercase tracking-widest font-bold">Dashboard</span>
        </button>
        <button className="nav-item" onClick={onScan}>
          <QrCode className="w-6 h-6 mb-1" />
          <span className="font-label text-[8px] uppercase tracking-widest font-bold">Scan</span>
        </button>
        <button className="nav-item" onClick={() => onNavigate('chat')}>
          <MessageSquareCode className="w-6 h-6 mb-1" />
          <span className="font-label text-[8px] uppercase tracking-widest font-bold">AI Chat</span>
        </button>
        <button className="nav-item" onClick={() => onNavigate('history')}>
          <HistoryIcon className="w-6 h-6 mb-1" />
          <span className="font-label text-[8px] uppercase tracking-widest font-bold">History</span>
        </button>
      </nav>
    </div>
  );
}
