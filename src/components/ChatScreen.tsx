import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  Bot, 
  PlusCircle, 
  ArrowUp, 
  LayoutGrid, 
  QrCode, 
  History,
  Car
} from 'lucide-react';
import { View } from '../types';

export default function ChatScreen({ onNavigate }: { onNavigate: (view: View) => void }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'ai',
      text: "Diagnostics complete. I detected a slight pressure variance in Cylinder 3. How would you like to proceed with the recalibration?",
      tags: ['Engine', 'Critical']
    },
    {
      id: 2,
      role: 'user',
      text: "Can you explain the long-term impact if I don't fix it now?"
    },
    {
      id: 3,
      role: 'ai',
      text: "Deferred maintenance will result in a **12% fuel efficiency drop** and potential catalytic converter degradation within 500 miles.",
      type: 'analysis'
    }
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), role: 'user', text: input }]);
    setInput('');
    
    // Auto-reply mock
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now(),
        role: 'ai',
        text: "I am cross-referencing your vehicle's telemetry data with the known issue profile. I recommend a physical inspection of the ignition coils. Would you like to see a step-by-step guide?"
      }]);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-background flex flex-col overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 w-full flex justify-between items-center px-10 h-20 z-50 bg-background/60 backdrop-blur-3xl border-b border-white/5">
        <div className="flex items-center gap-4">
          <Bot className="w-6 h-6 text-secondary" />
          <h1 className="text-lg font-black tracking-tighter text-white uppercase font-sans">AutoFix AI Assistant</h1>
        </div>
        <div className="w-10 h-10 rounded-full border border-white/10 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="User" className="w-full h-full object-cover" />
        </div>
      </header>

      {/* Messages */}
      <main className="flex-grow overflow-y-auto px-6 pt-6 pb-40 space-y-8 scrollbar-hide">
        {/* Status indicator */}
        <div className="flex flex-col items-center justify-center py-10 opacity-40">
          <div className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center mb-4">
            <Car className="w-8 h-8 text-secondary" />
          </div>
          <p className="font-label text-[10px] text-outline uppercase tracking-widest font-bold">Connected to Tesla Model S • OBD-II Active</p>
        </div>

        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} w-full`}
            >
              <div 
                className={`max-w-[80%] rounded-[2rem] p-6 text-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-primary-container/20 border border-primary-container/20 rounded-tr-none text-white' 
                    : 'glass-card rounded-tl-none border-secondary/10'
                }`}
              >
                {m.role === 'ai' && (
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-3 h-3 text-secondary fill-secondary" />
                    <span className="font-label text-[8px] text-outline uppercase tracking-widest font-bold">AI Analysis</span>
                  </div>
                )}
                <p>{m.text}</p>
                {m.tags && (
                  <div className="mt-4 flex gap-2">
                    {m.tags.map(t => (
                      <span key={t} className="px-3 py-1 rounded-lg bg-secondary/10 border border-secondary/20 text-[8px] text-secondary font-bold uppercase tracking-widest">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </main>

      {/* Input */}
      <div className="fixed bottom-32 left-0 w-full px-6 flex justify-center pointer-events-none">
        <div className="w-full max-w-4xl glass-card rounded-full p-2 flex items-center gap-3 border-secondary/20 shadow-2xl pointer-events-auto">
          <button className="w-12 h-12 rounded-full flex items-center justify-center text-outline hover:bg-white/5 transition-colors active:scale-90">
            <PlusCircle className="w-6 h-6" />
          </button>
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            className="bg-transparent border-none focus:ring-0 flex-grow text-white font-sans text-sm placeholder:text-outline/40 h-12 px-4" 
            placeholder="Ask AutoFix anything about your vehicle..." 
          />
          <button 
            onClick={send}
            className="w-12 h-12 rounded-full bg-secondary text-on-secondary flex items-center justify-center active:scale-90 transition-all hover:brightness-110"
          >
            <ArrowUp className="w-6 h-6 stroke-[3]" />
          </button>
        </div>
      </div>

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
        <button className="nav-item nav-item-active" onClick={() => onNavigate('chat')}>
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
