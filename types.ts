export enum Subject {
  MATEMATICA = 'Matemática',
  PORTUGUES = 'Português e Literatura',
  HISTORIA = 'História',
  GEOGRAFIA = 'Geografia',
  BIOLOGIA = 'Biologia',
  QUIMICA = 'Química',
  FISICA = 'Física',
  REDACAO = 'Redação',
  SIMULADO_GERAL = 'Simulado Geral',
}

export interface Score {
  id: string;
  date: string;
  subject: Subject;
  score: number; // 0-1000 for subjects, 0-100 for essays
}

export interface PerformanceAnalysis {
  strengths: string[];
  weaknesses: string[];
  summary: string;
  recommendations: string[];
}

export interface StudyTask {
    day: string;
    tasks: {
        subject: string;
        description: string;
        duration: string;
    }[];
}

export type StudyPlan = StudyTask[];

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export interface ContentResource {
  id: string;
  type: 'video' | 'text' | 'quiz';
  title: string;
  description: string;
  subject: Subject;
  url?: string;
}

export interface EssayAnalysis {
  overallScore: number;
  competencies: {
      name: string;
      score: number;
      feedback: string;
  }[];
  strengths: string;
  weaknesses: string;
  suggestions: string;
}

export interface EssaySubmission {
  id: string;
  title: string;
  essayText: string;
  submissionDate: string;
  analysisType: 'ia' | 'specialist';
  status: 'pending' | 'completed' | 'error';
  specialistName?: string;
  dueDate?: string;
  analysis: EssayAnalysis | null;
}

export enum BehavioralProfile {
  PRAGMATICO = 'Pragmático',
  TEORICO = 'Teórico',
  VISUAL = 'Visual',
  ORGANIZADO = 'Organizado'
}

export interface UserProfile {
  level: number;
  xp: number;
  xpToNextLevel: number;
  behavioralProfile: BehavioralProfile | null;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  subject: Subject;
  score: number;
  totalQuestions: number;
  questions: QuizQuestion[];
  userAnswers: string[];
  date: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

// Tipos para o Provão ENEM
export type ProvaoQuestionType = 'multiple-choice' | 'discursive';

export interface ProvaoQuestion {
  question: string;
  type: ProvaoQuestionType;
  options?: string[]; // Apenas para 'multiple-choice'
  subject: string;
}

export interface ProvaoEvaluationFeedback {
  isCorrect: boolean;
  feedback: string;
}

export interface ProvaoResult {
  finalScore: number; // 0-100
  feedbackPerQuestion: ProvaoEvaluationFeedback[];
  staminaAnalysis: string; // Análise de foco e ritmo
  xpGained: number;
}

export interface ProvaoAttempt {
  id: string;
  date: string;
  questions: ProvaoQuestion[];
  userAnswers: (string | null)[];
  result: ProvaoResult | null;
}

// Tipos para Perfil Comportamental e Missão Diária
export interface BehavioralQuestion {
  id: string;
  question: string;
}

export interface DailyMission {
  id: string;
  description: string;
  isCompleted: boolean;
  xpValue: number;
  relatedSubject?: Subject;
}