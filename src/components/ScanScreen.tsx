import { motion } from 'motion/react';
import { ArrowLeft, Flashlight, HelpCircle, Image, Camera, Sparkles } from 'lucide-react';

interface ScanScreenProps {
  onBack: () => void;
  onCapture: () => void;
}

export default function ScanScreen({ onBack, onCapture }: ScanScreenProps) {
  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      {/* Top Navigation */}
      <header className="fixed top-0 w-full flex justify-between items-center px-10 h-20 z-50 bg-background/20 backdrop-blur-3xl border-b border-white/5">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 -ml-2 text-on-surface hover:bg-white/5 rounded-full transition-colors active:scale-90">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <span className="font-display font-bold text-sm tracking-tight text-white/80">AutoFix AI Scanner</span>
        </div>
        
        <div className="flex items-center gap-6">
          <Flashlight className="w-6 h-6 text-secondary cursor-pointer" />
          <HelpCircle className="w-6 h-6 text-outline cursor-pointer" />
        </div>
      </header>

      {/* Camera View Area */}
      <main className="flex-grow relative overflow-hidden bg-surface-container-lowest">
        {/* Mock Camera Feed Background */}
        <div className="absolute inset-0 grayscale contrast-125 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1200" 
            alt="Engine" 
            className="w-full h-full object-cover" 
          />
        </div>

        {/* Scan UI Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-28 bg-surface-container-lowest/40 backdrop-blur-xl px-6 py-2 rounded-full border border-white/10"
          >
            <span className="font-label text-[10px] text-secondary uppercase tracking-[0.2em] font-bold">Align Problem Area</span>
          </motion.div>

          {/* Scanning Box */}
          <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-[2.5rem] border-[1px] border-secondary/20 overflow-hidden">
            {/* Corners */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-secondary rounded-tl-[2.5rem] shadow-[-4px_-4px_15px_rgba(93,230,255,0.3)]" />
            <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-secondary rounded-tr-[2.5rem] shadow-[4px_-4px_15px_rgba(93,230,255,0.3)]" />
            <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-secondary rounded-bl-[2.5rem] shadow-[-4px_4px_15px_rgba(93,230,255,0.3)]" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-secondary rounded-br-[2.5rem] shadow-[4px_4px_15px_rgba(93,230,255,0.3)]" />
            
            {/* Pulsing Scan Line */}
            <motion.div 
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute w-full h-[2px] bg-secondary shadow-[0_0_15px_#5de6ff] z-10" 
            />
            
            {/* Scanner Grid Overlay */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(93,210,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(93,210,255,0.2)_1px,transparent_1px)] bg-[size:20px_20px]" />
          </div>
        </div>

        {/* Interaction Buttons Overlay */}
        <section className="absolute bottom-12 left-0 w-full px-12 z-40">
          <div className="max-w-md mx-auto flex items-center justify-between">
            <button className="w-16 h-16 rounded-full flex items-center justify-center bg-surface-lowest/40 backdrop-blur-2xl border border-white/5 active:scale-90 transition-all text-on-surface">
              <Image className="w-6 h-6" />
            </button>
            
            <div className="relative group p-4">
              <div className="absolute -inset-2 bg-secondary/10 rounded-full blur-2xl group-hover:bg-secondary/20 transition-all" />
              <button 
                onClick={onCapture}
                className="relative w-20 h-20 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-[0_0_40px_rgba(93,230,255,0.4)] active:scale-95 transition-transform"
              >
                <div className="w-16 h-16 rounded-full border-2 border-on-secondary/30 flex items-center justify-center">
                  <Camera className="w-8 h-8 fill-on-secondary" />
                </div>
              </button>
            </div>
            
            <button className="w-16 h-16 rounded-full flex items-center justify-center bg-surface/40 backdrop-blur-2xl border border-white/5 active:scale-90 transition-all text-on-surface">
              <Sparkles className="w-6 h-6 text-secondary" />
            </button>
          </div>
        </section>
      </main>

      {/* Bottom Nav Hint (Simulated as being on top of camera) */}
      <footer className="h-24 bg-background border-t border-white/5 flex items-center justify-center">
        <p className="font-label text-[10px] text-outline/40 uppercase tracking-widest font-bold">Kinetic Precision Core Active</p>
      </footer>
    </div>
  );
}
