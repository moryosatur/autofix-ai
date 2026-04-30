export type View = 
  | 'splash' 
  | 'onboarding' 
  | 'dashboard' 
  | 'scan' 
  | 'analyzing' 
  | 'result' 
  | 'chat' 
  | 'history' 
  | 'paywall';

export interface Issue {
  id: string;
  type: string;
  title: string;
  description: string;
  severity: 'critical' | 'warning' | 'optimal';
  confidence: number;
  value: string;
}

export interface RoadmapStep {
  step: number;
  title: string;
  description: string;
}

export interface DiagnosticResult {
  timestamp: string;
  issues: Issue[];
  roadmap: RoadmapStep[];
  estimate: {
    min: number;
    max: number;
    currency: string;
    currencySymbol: string;
  };
}

export interface ScanHistoryItem {
  id: string;
  title: string;
  date: string;
  vehicle: string;
  status: 'critical' | 'warning' | 'optimal';
  image: string;
}
