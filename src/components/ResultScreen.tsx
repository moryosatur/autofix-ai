import { motion } from 'motion/react';
import { 
  Save, 
  Bot, 
  BatteryWarning, 
  Zap, 
  Wrench, 
  ChevronRight, 
  AlertTriangle,
  History,
  LayoutGrid
} from 'lucide-react';
import { DiagnosticResult, View } from '../types';

interface ResultScreenProps {
  result: DiagnosticResult;
  onNavigate: (view: View) => void;
}

export default function ResultScreen({ result, onNavigate }: ResultScreenProps) {
  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="sticky top-0 w-full flex justify-between items-center px-10 h-20 z-50 bg-background/60 backdrop-blur-3xl border-b border-white/5">
        <div className="flex items-center gap-4">
          <Wrench className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-black tracking-tighter text-white uppercase font-sans">AutoFix AI</h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="w-10 h-10 rounded-full border border-white/10 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="User" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-12 space-y-12">
        {/* Title and Actions */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <h2 className="font-display text-5xl font-light text-primary tracking-tight">Diagnostic Result</h2>
            <p className="text-on-surface-variant mt-2 opacity-60">Scan completed: {new Date(result.timestamp).toLocaleString()}</p>
          </motion.div>
          <div className="flex gap-4">
            <button className="btn-ghost px-6 h-12 rounded-xl">
              <Save className="w-4 h-4 text-outline" />
              <span className="font-label text-[10px] uppercase font-bold tracking-widest">Save</span>
            </button>
            <button onClick={() => onNavigate('chat')} className="btn-primary px-8 h-12 rounded-xl">
              <Bot className="w-4 h-4" />
              <span className="font-label text-[10px] uppercase font-bold tracking-widest">Ask AI</span>
            </button>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Issues Area */}
          <div className="lg:col-span-8 space-y-8">
            <div className="glass-card rounded-[2.5rem] p-10">
              <div className="flex items-center justify-between mb-10">
                <h3 className="font-display text-2xl font-medium text-white tracking-tight">Critical Issues</h3>
                <span className="bg-error/20 text-error px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-error/20 font-label">
                  {result.issues.length} Detected
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {result.issues.map((issue) => (
                  <motion.div 
                    key={issue.id}
                    whileHover={{ scale: 1.02 }}
                    className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 flex flex-col gap-6 relative overflow-hidden group transition-all"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-error/5 blur-3xl rounded-full" />
                    
                    <div className="flex justify-between items-start">
                      <div className={`p-4 rounded-2xl bg-${issue.severity === 'critical' ? 'error' : 'tertiary'}/10 shadow-[0_0_20px_rgba(255,255,255,0.05)]`}>
                        {issue.type === 'battery' ? <BatteryWarning className="w-6 h-6 text-error" /> : <Zap className="w-6 h-6 text-tertiary" />}
                      </div>
                      <span className={`text-${issue.severity === 'critical' ? 'error' : 'tertiary'} font-display font-medium text-3xl`}>
                        {issue.value}
                      </span>
                    </div>
                    
                    <div>
                      <h4 className="text-white font-medium text-xl mb-2">{issue.title}</h4>
                      <p className="text-on-surface-variant text-sm leading-relaxed opacity-70">{issue.description}</p>
                    </div>
                    
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: issue.value }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-full bg-${issue.severity === 'critical' ? 'error' : 'tertiary'}`} 
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Repair Roadmap */}
            <div className="glass-card rounded-[2.5rem] p-10">
              <h3 className="font-display text-2xl font-medium text-white tracking-tight mb-10 flex items-center gap-4">
                <Wrench className="w-7 h-7 text-secondary" />
                Repair Roadmap
              </h3>
              
              <div className="space-y-4">
                {result.roadmap.map((step) => (
                  <motion.div 
                    key={step.step}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-8 p-8 bg-white/[0.02] rounded-3xl border border-white/5 hover:bg-white/[0.04] transition-all cursor-pointer group"
                  >
                    <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center rounded-full border border-secondary/20 text-secondary font-display font-bold text-lg group-hover:bg-secondary group-hover:text-on-secondary transition-all duration-300">
                      {step.step < 10 ? `0${step.step}` : step.step}
                    </div>
                    <div className="flex-grow">
                      <h5 className="text-white font-medium text-lg">{step.title}</h5>
                      <p className="text-on-surface-variant text-sm mt-1 opacity-60">{step.description}</p>
                    </div>
                    <ChevronRight className="w-6 h-6 text-outline group-hover:text-secondary group-hover:translate-x-2 transition-all" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Side Info Panels */}
          <div className="lg:col-span-4 space-y-8">
            {/* Priority Status */}
            <div className="glass-card rounded-[2.5rem] p-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full border-4 border-tertiary/20 flex items-center justify-center mb-8 relative">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-4 border-tertiary border-t-transparent" 
                />
                <AlertTriangle className="w-10 h-10 text-tertiary" />
              </div>
              
              <h3 className="font-display text-2xl font-medium text-white mb-4">Priority: Medium</h3>
              
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                <span className="px-4 py-1.5 bg-green-500/10 text-green-400 text-[9px] font-bold uppercase tracking-widest rounded-full border border-green-500/20 font-label">Safe to Drive</span>
                <span className="px-4 py-1.5 bg-tertiary/10 text-tertiary text-[9px] font-bold uppercase tracking-widest rounded-full border border-tertiary/20 font-label">Needs Attention</span>
              </div>
              
              <p className="text-on-surface-variant text-sm italic leading-relaxed opacity-60">
                "The vehicle is operational, but electrical instability may affect non-critical systems."
              </p>
            </div>

            {/* Estimated Cost */}
            <div className="rounded-[2.5rem] p-10 bg-gradient-to-br from-primary-container/20 via-surface-container-high/40 to-surface-container-high border border-white/5 relative overflow-hidden shadow-2xl backdrop-blur-3xl">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-secondary/10 blur-3xl" />
              <h3 className="font-label text-[10px] text-secondary mb-6 uppercase tracking-[0.3em] font-bold">Estimated Repair Cost</h3>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-6xl font-light text-white tracking-tighter">
                  {result.estimate.currencySymbol}{result.estimate.min}–{result.estimate.max}
                </span>
              </div>
              <p className="text-on-surface-variant text-xs mt-6 opacity-60">Based on local parts and average labor time (45 mins).</p>
              
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-10 py-5 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all font-label text-[10px] uppercase tracking-widest text-primary"
              >
                Find Parts Nearby
              </motion.button>
            </div>

            {/* AI Insights */}
            <div className="glass-card rounded-[2.5rem] p-2 overflow-hidden border-white/5">
              <div className="relative aspect-video rounded-[2.2rem] overflow-hidden mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=400" 
                  alt="Engine" 
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <div className="absolute bottom-6 left-6 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-secondary/20 backdrop-blur-md flex items-center justify-center border border-secondary/30">
                    <Bot className="w-4 h-4 text-secondary" />
                  </div>
                  <span className="font-label text-[10px] text-secondary uppercase font-bold tracking-widest">AI Pro-Tip</span>
                </div>
              </div>
              <div className="p-6 pt-0">
                <p className="text-on-surface-variant text-sm leading-relaxed opacity-70">
                  Most battery terminal corrosion can be cleaned using a simple mixture of baking soda and water before tightening the clamps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-8 pb-10 pt-4 bg-background/80 backdrop-blur-[40px] rounded-t-[2.5rem] border-t border-white/5 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <button className="nav-item" onClick={() => onNavigate('dashboard')}>
          <LayoutGrid className="w-6 h-6 mb-1" />
          <span className="font-label text-[8px] uppercase tracking-widest font-bold">Dashboard</span>
        </button>
        <button className="nav-item" onClick={() => onNavigate('scan')}>
          <QrCode className="w-6 h-6 mb-1" />
          <span className="font-label text-[8px] uppercase tracking-widest font-bold">Scan</span>
        </button>
        <button className="nav-item-active nav-item" onClick={() => onNavigate('chat')}>
          <Bot className="w-6 h-6 mb-1" />
          <span className="font-label text-[8px] uppercase tracking-widest font-bold">AI Chat</span>
        </button>
        <button className="nav-item" onClick={() => onNavigate('history')}>
          <History className="w-6 h-6 mb-1" />
          <span className="font-label text-[8px] uppercase tracking-widest font-bold">History</span>
        </button>
      </nav>
    </div>
  );
}
