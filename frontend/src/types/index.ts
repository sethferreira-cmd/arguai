export type Stance = "FOR" | "AGAINST";
export type Sender = "USER" | "AI";
export type Personality = "PROFESSOR" | "LAWYER" | "DEVILS_ADVOCATE" | "SOCRATIC";
export type Difficulty = "BEGINNER" | "INTERMEDIATE" | "EXPERT";
export type DebateStatus = "ACTIVE" | "COMPLETED";

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface ArgumentScore {
  id: string;
  logic: number;
  evidence: number;
  clarity: number;
  persuasiveness: number;
  overallScore: number;
  suggestion: string;
}

export interface Fallacy {
  id: string;
  type: string;
  explanation: string;
}

export interface Message {
  id: string;
  debateId: string;
  sender: Sender;
  content: string;
  createdAt: string;
  score?: ArgumentScore | null;
  fallacies?: Fallacy[];
}

export interface Debate {
  id: string;
  topic: string;
  userStance: Stance;
  aiStance: Stance;
  personality: Personality;
  difficulty: Difficulty;
  status: DebateStatus;
  createdAt: string;
  updatedAt: string;
  messages?: Message[];
  _count?: { messages: number };
}

export interface StatsOverview {
  totalDebates: number;
  totalCompleted: number;
  totalArguments: number;
  averageScores: {
    logic: number;
    evidence: number;
    clarity: number;
    persuasiveness: number;
    overall: number;
  };
}

export interface FallacyStat {
  type: string;
  count: number;
}

export interface ProgressPoint {
  date: string;
  score: number;
}
