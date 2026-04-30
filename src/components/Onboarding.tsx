import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Box, Cpu, ShieldCheck, Zap } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: "Scan Instantly",
    description: "Capture your car problem in seconds with our advanced visual recognition.",
    icon: <Zap className="w-12 h-12 text-secondary" />,
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800",
    label: "Scanner Active",
    color: "secondary"
  },
  {
    id: 2,
    title: "AI Diagnosis",
    description: "Understand complex mechanical issues with clinical precision and clarity.",
    icon: <Cpu className="w-12 h-12 text-primary" />,
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800",
    label: "Neural Sync",
    color: "primary"
  },
  {
    id: 3,
    title: "Predictive Care",
    description: "Stay ahead of repairs with early detection and real-time maintenance alerts.",
    icon: <ShieldCheck className="w-12 h-12 text-tertiary" />,
    image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=800",
    label: "Safety First",
    color: "tertiary"
  }
];

export default function Onboarding({ onFinish }: { onFinish: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);

  const next = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onFinish();
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[150px] -z-10" />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="w-full max-w-lg flex flex-col items-center text-center space-y-12"
        >
          <div className="relative w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden glass-card p-2">
            <div className="relative w-full h-full rounded-[2rem] overflow-hidden">
              <img 
                src={steps[currentStep].image} 
                alt={steps[currentStep].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6">
                <span className="px-4 py-1 bg-background/50 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest text-secondary">
                  {steps[currentStep].label}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-center mb-6">
              {steps[currentStep].icon}
            </div>
            <h2 className="font-display text-4xl font-bold text-white tracking-tight">
              {steps[currentStep].title}
            </h2>
            <p className="text-on-surface-variant text-lg max-w-sm mx-auto leading-relaxed">
              {steps[currentStep].description}
            </p>
          </div>

          <div className="flex gap-2">
            {steps.map((_, i) => (
              <div 
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentStep ? "w-8 bg-secondary shadow-[0_0_10px_rgba(93,230,255,0.8)]" : "w-1.5 bg-outline-variant"
                }`}
              />
            ))}
          </div>

          <div className="w-full pt-8">
            <button 
              onClick={next}
              className="w-full h-16 rounded-full bg-secondary text-on-secondary font-label text-sm flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(93,230,255,0.4)] active:scale-95 transition-all group"
            >
              <span className="tracking-[0.2em] uppercase font-bold">
                {currentStep === steps.length - 1 ? "Start Journey" : "Continue"}
              </span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="mt-8 text-center text-outline/40 font-label text-[10px] uppercase tracking-widest">
              Automated Diagnostics System v4.0.2
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
