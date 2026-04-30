import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import SplashScreen from './components/SplashScreen';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import ScanScreen from './components/ScanScreen';
import AnalyzingScreen from './components/AnalyzingScreen';
import ResultScreen from './components/ResultScreen';
import ChatScreen from './components/ChatScreen';
import HistoryScreen from './components/HistoryScreen';
import PaywallScreen from './components/PaywallScreen';
import { View, DiagnosticResult } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('splash');
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResult | null>(null);

  const startScan = () => {
    setCurrentView('scan');
  };

  const handleCapture = async () => {
    setCurrentView('analyzing');
    // Simulated API call
    try {
      const response = await fetch('/api/diagnose', { method: 'POST' });
      const data = await response.json();
      setDiagnosticResult(data);
    } catch (e) {
      console.error("Diagnosis failed", e);
    }
  };

  const handleFinishAnalysis = () => {
    setCurrentView('result');
  };

  const handleNavigate = (view: View) => {
    setCurrentView(view);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-background">
      <AnimatePresence mode="wait">
        {currentView === 'splash' && (
          <SplashScreen key="splash" onComplete={() => setCurrentView('onboarding')} />
        )}
        
        {currentView === 'onboarding' && (
          <Onboarding key="onboarding" onFinish={() => setCurrentView('dashboard')} />
        )}
        
        {currentView === 'dashboard' && (
          <Dashboard 
            key="dashboard" 
            onNavigate={handleNavigate} 
            onScan={startScan} 
          />
        )}
        
        {currentView === 'history' && (
          <HistoryScreen key="history" onNavigate={handleNavigate} />
        )}
        
        {currentView === 'chat' && (
          <ChatScreen key="chat" onNavigate={handleNavigate} />
        )}
        
        {currentView === 'scan' && (
          <ScanScreen key="scan" onBack={() => setCurrentView('dashboard')} onCapture={handleCapture} />
        )}
        
        {currentView === 'analyzing' && (
          <AnalyzingScreen key="analyzing" onComplete={handleFinishAnalysis} />
        )}
        
        {currentView === 'result' && diagnosticResult && (
          <ResultScreen key="result" result={diagnosticResult} onNavigate={handleNavigate} />
        )}
        
        {currentView === 'paywall' && (
          <PaywallScreen key="paywall" onBack={() => setCurrentView('dashboard')} />
        )}
      </AnimatePresence>
    </div>
  );
}
