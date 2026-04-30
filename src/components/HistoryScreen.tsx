import { motion } from 'motion/react';
import { 
  Search, 
  SlidersHorizontal, 
  ChevronRight, 
  Calendar, 
  Car,
  TrendingUp,
  LayoutGrid,
  QrCode,
  Bot,
  History as HistoryIcon
} from 'lucide-react';
import { View, ScanHistoryItem } from '../types';

const historyItems: ScanHistoryItem[] = [
  {
    id: "1",
    title: "Engine Overheating",
    date: "Oct 24, 2023",
    vehicle: "Tesla Model S",
    status: "critical",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "2",
    title: "Brake Pad Wear",
    date: "Oct 18, 2023",
    vehicle: "Tesla Model S",
    status: "warning",
    image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "3",
    title: "Routine System Check",
    date: "Sep 30, 2023",
    vehicle: "Tesla Model S",
    status: "optimal",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=200"
  }
];

export default function HistoryScreen({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="sticky top-0 w-full flex justify-between items-center px-10 h-20 z-50 bg-background/60 backdrop-blur-3xl border-b border-white/5">
        <div className="flex items-center gap-4">
          <HistoryIcon className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-black tracking-tighter text-white uppercase font-sans">AutoFix AI</h1>
        </div>
        <div className="w-10 h-10 rounded-full border border-white/10 overflow-hidden cursor-pointer">
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="User" className="w-full h-full object-cover" />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 mt-12 space-y-12">
        <section className="space-y-8">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl font-light text-white tracking-tight"
          >
            Diagnostic History
          </motion.h2>

          <div className="relative group">
            <div className="absolute inset-0 bg-secondary/5 blur-2xl group-focus-within:bg-secondary/15 transition-all duration-500 rounded-full" />
            <div className="relative flex items-center glass-card rounded-full px-8 py-5 focus-within:border-secondary/40 transition-all border-white/5 shadow-xl">
              <Search className="w-5 h-5 text-outline" />
              <input 
                className="bg-transparent border-none focus:ring-0 w-full px-5 text-white placeholder:text-outline/40 font-sans text-sm" 
                placeholder="Search by issue, date, or vehicle..." 
                type="text"
              />
              <SlidersHorizontal className="w-5 h-5 text-outline cursor-pointer hover:text-secondary transition-colors" />
            </div>
          </div>
        </section>

        {/* History List */}
        <section className="space-y-6">
          <p className="font-label text-[10px] text-outline uppercase tracking-[0.3em] px-2 font-bold mb-6">Recent Scans</p>
          <div className="grid gap-6">
            {historyItems.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="glass-card rounded-[2rem] p-5 flex items-center gap-8 hover:bg-white/[0.04] transition-all cursor-pointer border-white/5 group"
              >
                <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 border border-white/5">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display text-xl font-medium text-white">{item.title}</h3>
                    <span className={`font-label text-[8px] font-bold px-3 py-1 rounded-lg border uppercase tracking-widest ${
                      item.status === 'critical' ? 'text-error border-error/20 bg-error/5' :
                      item.status === 'warning' ? 'text-tertiary border-tertiary/20 bg-tertiary/5' :
                      'text-secondary border-secondary/20 bg-secondary/5'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-outline/60 font-sans text-xs">
                    <span className="flex items-center gap-2 font-medium">
                      <Calendar className="w-3 h-3" /> {item.date}
                    </span>
                    <span className="flex items-center gap-2 font-medium">
                      <Car className="w-3 h-3" /> {item.vehicle}
                    </span>
                  </div>
                </div>
                
                <div className="pr-2">
                  <ChevronRight className="w-6 h-6 text-outline opacity-40 group-hover:text-secondary group-hover:translate-x-1 group-hover:opacity-100 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Status Analytics Bento */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
          <div className="glass-card p-8 rounded-[2.5rem] space-y-6 border-white/5 group">
            <div className="flex items-center gap-4">
              <TrendingUp className="w-6 h-6 text-secondary" />
              <h4 className="font-label text-[10px] text-white uppercase tracking-widest font-bold">Reliability Index</h4>
            </div>
            <div className="flex items-end gap-3">
              <span className="font-display text-5xl font-light text-white leading-none">94%</span>
              <span className="text-secondary text-xs mb-1 font-bold">+2.4% <span className="opacity-40">vs prev month</span></span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "94%" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-primary to-secondary shadow-[0_0_15px_rgba(34,211,238,0.5)]" 
              />
            </div>
          </div>

          <div className="glass-card p-8 rounded-[2.5rem] space-y-6 border-white/5 bg-gradient-to-br from-white/[0.02] to-transparent">
            <div className="flex items-center gap-4">
              <TrendingUp className="w-6 h-6 text-tertiary" />
              <h4 className="font-label text-[10px] text-white uppercase tracking-widest font-bold">Estimated Savings</h4>
            </div>
            <div className="flex items-end gap-3">
              <span className="font-display text-5xl font-light text-white leading-none">$1,240</span>
              <span className="text-tertiary text-xs mb-1 font-bold">AI Early Detection</span>
            </div>
            <p className="text-outline/60 text-xs leading-relaxed max-w-xs">
              Preventative maintenance identified through history scans has avoided major transmission repairs.
            </p>
          </div>
        </section>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-8 pb-10 pt-4 bg-background/80 backdrop-blur-[40px] rounded-t-[2.5rem] border-t border-white/5 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <button className="nav-item" onClick={() => onNavigate('dashboard')}>
          <LayoutGrid className="w-6 h-6 mb-1" />
          <span className="font-label text-[8px] uppercase tracking-widest font-bold">Dashboard</span>
        </button>
        <button className="nav-item" onClick={() => onNavigate('scan')}>
          <QrCode className="w-6 h-6 mb-1" />
          <span className="font-label text-[8px] uppercase tracking-widest font-bold">Scan</span>
        </button>
        <button className="nav-item" onClick={() => onNavigate('chat')}>
          <Bot className="w-6 h-6 mb-1" />
          <span className="font-label text-[8px] uppercase tracking-widest font-bold">AI Chat</span>
        </button>
        <button className="nav-item nav-item-active" onClick={() => onNavigate('history')}>
          <HistoryIcon className="w-6 h-6 mb-1" />
          <span className="font-label text-[8px] uppercase tracking-widest font-bold">History</span>
        </button>
      </nav>
    </div>
  );
}
