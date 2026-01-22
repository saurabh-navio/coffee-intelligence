
export enum View {
  ANALYZE = 'ANALYZE',
  CHAT = 'CHAT',
  HISTORY = 'HISTORY'
}

export interface AnalysisResult {
  identity: {
    type: string;
    variety: string;
    confidence: number;
  };
  condition: {
    healthStatus: string;
    detectedIssues: string[];
    potentialDefects: string[];
  };
  detailedInsights: string[];
  careInstructions: {
    soil: string;
    irrigation: string;
    climate: string;
    pestControl: string;
  };
  deepReasoning?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  thinking?: string;
}
