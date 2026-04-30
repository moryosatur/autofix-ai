import { motion } from 'motion/react';
import { Bot, Database, MemoryStick } from 'lucide-react';
import { useEffect } from 'react';

export default function AnalyzingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 4000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[60] bg-background flex flex-col items-center justify-center p-10 overflow-hidden">
      {/* Radar rings background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-20">
        {[300, 500, 700, 900].map((size, idx) => (
          <motion.div
            key={idx}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.2, duration: 1 }}
            style={{ width: size, height: size }}
            className="absolute border border-secondary/20 rounded-full"
          />
        ))}
        <div className="absolute w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] animate-pulse" />
      </div>

      <div className="z-10 flex flex-col items-center text-center space-y-12 max-w-2xl">
        <div className="relative">
          <div className="w-48 h-48 rounded-full border-4 border-secondary/10 flex items-center justify-center relative">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="absolute inset-0 border-t-4 border-secondary rounded-full" 
            />
            <Bot className="w-16 h-16 text-secondary drop-shadow-[0_0_15px_rgba(93,230,255,0.6)]" />
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-secondary text-on-secondary rounded-full font-label text-[10px] font-bold uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(93,230,255,0.4)]">
            AI Active
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="font-display text-5xl font-light text-white tracking-tight">Analyzing...</h1>
          <p className="text-on-surface-variant max-w-sm mx-auto leading-relaxed">
            AI is processing your vehicle data. Cross-referencing 2.4M diagnostic patterns for precision accuracy.
          </p>
        </div>

        {/* Progress Module */}
        <div className="w-full max-w-md space-y-6 glass-card p-10 rounded-[2.5rem] border-white/5 relative overflow-hidden">
          <div className="flex justify-between items-end mb-2">
            <span className="font-label text-[10px] text-secondary uppercase tracking-[0.2em] font-bold">Neural Processing</span>
            <span className="font-display text-2xl font-medium text-white">78%</span>
          </div>
          
          <div className="w-full h-3 bg-surface-container rounded-full overflow-hidden border border-white/5 p-1">
            <motion.div 
              initial={{ width: "0%" }}
              animate={{ width: "78%" }}
              transition={{ duration: 3, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-secondary to-primary-container rounded-full shadow-[0_0_15px_rgba(93,230,255,0.5)]" 
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl border border-white/5">
              <Database className="w-4 h-4 text-outline" />
              <span className="font-label text-[10px] text-outline uppercase tracking-wider">Logs Parsed</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-3 bg-secondary/5 rounded-xl border border-secondary/10">
              <MemoryStick className="w-4 h-4 text-secondary font-bold" />
              <span className="font-label text-[10px] text-secondary uppercase tracking-wider">LLM Thinking</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
