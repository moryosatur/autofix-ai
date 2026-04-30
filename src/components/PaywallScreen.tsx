import { motion } from 'motion/react';
import { 
  X, 
  Bot, 
  Zap, 
  FileText, 
  Bell, 
  ChevronRight,
  ShieldCheck,
  Star,
  Check
} from 'lucide-react';
import { View } from '../types';

export default function PaywallScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col overflow-y-auto selection:bg-secondary selection:text-on-secondary">
      {/* Background decoration */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[800px] h-[800px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Header */}
      <header className="sticky top-0 w-full flex justify-between items-center px-10 h-20 z-50 bg-background/60 backdrop-blur-3xl border-b border-white/5">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 -ml-2 text-outline hover:bg-white/5 rounded-full transition-colors active:scale-90">
            <X className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-black tracking-tighter text-white uppercase font-sans">AutoFix AI</h1>
        </div>
        <div className="w-10 h-10 rounded-full border border-white/10 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="User" className="w-full h-full object-cover" />
        </div>
      </header>

      <main className="pt-12 pb-20 px-8 max-w-4xl mx-auto flex flex-col items-center">
        {/* Banner */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center px-5 py-2 rounded-full border border-secondary/30 bg-secondary/10 mb-8"
          >
            <Star className="w-4 h-4 text-secondary fill-secondary mr-2" />
            <span className="font-label text-[10px] text-secondary uppercase tracking-[0.2em] font-bold">Premium Intelligence</span>
          </motion.div>
          <h2 className="font-display text-5xl font-light text-white mb-6 tracking-tight">Unlock Full Intelligence</h2>
          <p className="text-on-surface-variant max-w-lg mx-auto text-lg leading-relaxed opacity-70">
            Elevate your diagnostic capabilities with our most advanced AI engine. Real-time predictive analytics at your fingertips.
          </p>
        </div>

        {/* Features List */}
        <div className="w-full space-y-6 mb-16">
          {[
            { 
              title: "Unlimited Deep Scans", 
              desc: "Exhaustive system-wide analysis without daily limits.", 
              icon: <Zap className="text-primary" />,
              bg: "primary"
            },
            { 
              title: "Priority AI Support", 
              desc: "Instant responses from our highest-tier mechanical LLM.", 
              icon: <Bot className="text-secondary" />,
              bg: "secondary"
            },
            { 
              title: "Export Smart Reports", 
              desc: "Generate professional PDF datasets for shops.", 
              icon: <FileText className="text-tertiary" />,
              bg: "tertiary"
            },
            { 
              title: "Predictive Health Alerts", 
              desc: "Identify failures before they happen with telemetry.", 
              icon: <Bell className="text-error" />,
              bg: "error"
            }
          ].map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-6 p-6 rounded-3xl hover:bg-white/5 transition-all border border-transparent hover:border-white/5"
            >
              <div className={`w-14 h-14 rounded-2xl bg-${f.bg}/10 flex items-center justify-center border border-${f.bg}/20 shadow-lg`}>
                {f.icon}
              </div>
              <div>
                <h4 className="font-display text-xl font-medium text-white mb-1">{f.title}</h4>
                <p className="text-on-surface-variant text-sm opacity-60">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pricing Selection */}
        <div className="w-full glass-card p-10 rounded-[2.5rem] border-white/5 space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
            <ShieldCheck className="w-32 h-32 text-secondary" />
          </div>
          
          <div className="space-y-4">
            <label className="block relative cursor-pointer group">
              <input type="radio" name="plan" className="peer hidden" defaultChecked />
              <div className="p-8 rounded-3xl border border-white/10 bg-white/5 transition-all duration-300 peer-checked:border-secondary peer-checked:bg-secondary/10 group-hover:bg-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="w-8 h-8 rounded-full border-2 border-white/20 peer-checked:border-secondary flex items-center justify-center">
                    <Check className="w-4 h-4 text-secondary opacity-0 peer-checked:opacity-100" />
                  </div>
                  <div>
                    <span className="block text-white font-display text-xl font-medium">Monthly Access</span>
                    <span className="text-xs text-outline font-medium tracking-wide">Billed every 30 days</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block text-2xl font-bold text-white">$9.99</span>
                  <span className="text-[10px] text-secondary font-bold uppercase tracking-widest">Flexible</span>
                </div>
              </div>
            </label>

            <label className="block relative cursor-pointer group">
              <input type="radio" name="plan" className="peer hidden" />
              <div className="p-8 rounded-3xl border border-white/10 bg-white/5 transition-all duration-300 peer-checked:border-secondary peer-checked:bg-secondary/10 group-hover:bg-white/[0.08] flex items-center justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-secondary px-5 py-2 text-[10px] font-bold text-on-secondary rounded-bl-2xl uppercase tracking-widest">Best Value</div>
                <div className="flex items-center gap-6">
                  <div className="w-8 h-8 rounded-full border-2 border-white/20 peer-checked:border-secondary flex items-center justify-center">
                    <Check className="w-4 h-4 text-secondary opacity-0 peer-checked:opacity-100" />
                  </div>
                  <div>
                    <span className="block text-white font-display text-xl font-medium">Annual Pro</span>
                    <span className="text-xs text-outline font-medium tracking-wide">Save 33% per year</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block text-2xl font-bold text-white">$79.99</span>
                  <span className="text-[10px] text-outline/40 line-through font-bold">$119.88</span>
                </div>
              </div>
            </label>
          </div>

          <button className="w-full h-16 rounded-2xl bg-gradient-to-r from-primary to-secondary text-on-primary font-bold text-lg tracking-wide shadow-[0_8px_30px_rgba(93,230,255,0.4)] hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3">
            <span>GO PRO</span>
            <Zap className="w-5 h-5 fill-on-primary" />
          </button>
          
          <p className="text-center text-xs text-outline/40 font-medium">
            Secure payment via Stripe. Cancel anytime in account settings.
          </p>
        </div>
      </main>
    </div>
  );
}
