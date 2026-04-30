import { motion } from 'motion/react';

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 mb-12"
      >
        <div className="relative w-48 h-48 flex items-center justify-center bg-surface-container-lowest/40 rounded-full border border-white/5 shadow-[0_0_60px_rgba(34,211,238,0.1)]">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-secondary/5 to-transparent opacity-50" />
          
          <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <motion.path 
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              d="M15 65C15 65 18 45 40 40C62 35 85 45 85 65H15Z" 
              stroke="#5de6ff" 
              strokeWidth="1.5"
            />
            <path d="M25 65V70H35V65" stroke="#5de6ff" strokeWidth="1.5" />
            <path d="M65 65V70H75V65" stroke="#5de6ff" strokeWidth="1.5" />
            
            <motion.circle 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              cx="50" cy="50" r="4" fill="#adc6ff" 
            />
            
            <circle cx="30" cy="50" r="2" fill="#5de6ff" />
            <circle cx="70" cy="50" r="2" fill="#5de6ff" />
            <circle cx="50" cy="30" r="2" fill="#5de6ff" />
            <circle cx="50" cy="70" r="2" fill="#5de6ff" />
          </svg>
        </div>
      </motion.div>

      <div className="relative z-10 space-y-4 text-center">
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-display text-5xl font-black text-white uppercase tracking-[0.3em]"
        >
          AutoFix AI
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 1, duration: 1 }}
          className="font-label text-xs text-outline uppercase tracking-[0.4em]"
        >
          Intelligence for Your Car
        </motion.p>
      </div>

      <div className="absolute bottom-24 flex flex-col items-center gap-6">
        <div className="w-48 h-[1px] bg-white/5 relative overflow-hidden">
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-secondary to-transparent" 
          />
        </div>
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.5 }}
          className="font-label text-[10px] text-on-surface/40 tracking-[0.2em] uppercase"
        >
          Initializing Systems
        </motion.span>
      </div>

      {/* Auto complete for demo purposes */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 3 }}
        onAnimationComplete={onComplete}
      />
    </motion.div>
  );
}
