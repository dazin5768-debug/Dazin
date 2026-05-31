export interface SoCComponent {
  id: string;
  name: string;
  fullName: string;
  iconName: string; // Used to select Lucide icons dynamically
  description: string;
  function: string;
  realLifeExample: string;
  color: string; // Tailwind glow/text color class
}

export interface PerformaceFactor {
  title: string;
  iconName: string;
  value: string;
  explanation: string;
  importance: string; // High, Medium, Crucial
  metric: string;
}

export interface PopularSoC {
  name: string;
  brand: string;
  fabrication: string;
  cpuCores: string;
  mainFocus: string;
  advantages: string[];
  benchmarkScore: string; // e.g. AnTuTu score or highlight
  logoColor: string;
}

export interface MythFact {
  id: string;
  myth: string;
  fact: string;
  explanation: string;
  illustrationTitle: string;
  illustrationText: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
