import React, { createContext, useState, useCallback, ReactNode, useMemo, useEffect, useContext } from 'react';
import { Score, PerformanceAnalysis, StudyPlan, ChatMessage, EssaySubmission, EssayAnalysis, UserProfile, Subject, QuizQuestion, QuizAttempt, AuthUser, ProvaoQuestion, ProvaoResult, ProvaoAttempt, BehavioralProfile, DailyMission, BehavioralQuestion } from '../types';
import { getPerformanceAnalysis, getStudyPlan, getChatbotResponse, initChat, getEssayAnalysis, generateQuizStream, generateProvaoEnemStream, evaluateProvaoEnem, getBehavioralQuestions, getBehavioralProfile, generateDailyMission } from '../services/geminiService';
import { Chat } from '@google/genai';

const specialistNames = [
    "Prof.ª Almeida", "Prof. Carvalho", "Dr. Ribeiro", "Ms. Ferreira", 
    "Prof. Oliveira", "Dra. Souza", "Prof. Costa", "Ms. Pereira"
];

const initialProfile: UserProfile = {
  level: 1,
  xp: 0,
  xpToNextLevel: 100,
  behavioralProfile: null,
};

// Helper to safely get items from localStorage
const getFromStorage = <T,>(key: string, defaultValue: T): T => {
    try {
        const saved = localStorage.getItem(key);
        if (key === 'dailyMission' && saved) {
            const parsed = JSON.parse(saved);
            // Check if parsed is valid and has the expected structure
            if (parsed && parsed.id && typeof parsed.id === 'string') {
                const today = new Date().toISOString().split('T')[0];
                // Reset mission if it's from a previous day
                if (parsed.id.split('-')[1] !== today) return defaultValue;
            } else {
                // If parsed is null or doesn't have the expected structure, return default
                return defaultValue;
            }
        }
        return saved ? JSON.parse(saved) : defaultValue;
    } catch (error) {
        console.error(`Failed to parse ${key} from localStorage`, error);
        return defaultValue;
    }
};

interface AppContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string) => Promise<void>;
  logout: () => void;
  scores: Score[];
  analysis: PerformanceAnalysis | null;
  studyPlan: StudyPlan | null;
  chatHistory: ChatMessage[];
  essaySubmissions: EssaySubmission[];
  userProfile: UserProfile;
  dailyMission: DailyMission | null;
  quizState: {
    isLoading: boolean;
    questions: QuizQuestion[] | null;
    subject: Subject | null;
    attempt: QuizAttempt | null;
    error: string | null;
  },
  provaoState: {
    status: 'idle' | 'loading' | 'active' | 'evaluating' | 'finished';
    questions: ProvaoQuestion[];
    attempt: ProvaoAttempt | null;
    error: string | null;
  },
  behavioralState: {
    isLoading: boolean;
    showModal: boolean;
    questions: BehavioralQuestion[];
  },
  isLoadingAnalysis: boolean;
  isChatbotLoading: boolean;
  isEssayLoading: (id: string) => boolean;
  error: string | null;
  addScoreAndAnalyze: (newScores: Omit<Score, 'id' | 'date'>[]) => Promise<void>;
  sendMessage: (message: string) => Promise<void>;
  submitEssay: (essay: { title: string, text: string, type: 'ia' | 'specialist' }) => Promise<void>;
  startQuiz: (subject: Subject) => Promise<void>;
  submitQuiz: (answers: Record<number, string>) => void;
  resetQuiz: () => void;
  startProvao: (numberOfQuestions: number) => Promise<void>;
  submitProvao: (answers: (string | null)[], timestamps: number[]) => Promise<void>;
  resetProvao: () => void;
  professorMessage: string | null;
  setProfessorMessage: (message: string | null) => void;
  fetchBehavioralQuestions: () => Promise<void>;
  submitBehavioralProfile: (answers: { question: string, answer: string }[]) => Promise<void>;
  completeDailyMission: () => void;
  closeBehavioralModal: () => void;
  openBehavioralModal: () => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(() => getFromStorage('authUser', null));
  const [scores, setScores] = useState<Score[]>(() => getFromStorage('scores', []));
  const [analysis, setAnalysis] = useState<PerformanceAnalysis | null>(() => getFromStorage('analysis', null));
  const [studyPlan, setStudyPlan] = useState<StudyPlan | null>(() => getFromStorage('studyPlan', null));
  const [essaySubmissions, setEssaySubmissions] = useState<EssaySubmission[]>(() => getFromStorage('essaySubmissions', []));
  const [userProfile, setUserProfile] = useState<UserProfile>(() => getFromStorage('userProfile', initialProfile));
  const [dailyMission, setDailyMission] = useState<DailyMission | null>(() => getFromStorage('dailyMission', null));

  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [loadingEssayIds, setLoadingEssayIds] = useState<Set<string>>(new Set());
  
  const [quizState, setQuizState] = useState<{
    isLoading: boolean;
    questions: QuizQuestion[] | null;
    subject: Subject | null;
    attempt: QuizAttempt | null;
    error: string | null;
  }>({ isLoading: false, questions: null, subject: null, attempt: null, error: null });

  const [provaoState, setProvaoState] = useState<{
    status: 'idle' | 'loading' | 'active' | 'evaluating' | 'finished';
    questions: ProvaoQuestion[];
    attempt: ProvaoAttempt | null;
    error: string | null;
  }>({ status: 'idle', questions: [], attempt: null, error: null });

  const [behavioralState, setBehavioralState] = useState<{
    isLoading: boolean;
    showModal: boolean;
    questions: BehavioralQuestion[];
  }>({ isLoading: false, showModal: false, questions: [] });
  
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);
  const [isChatbotLoading, setIsChatbotLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [professorMessage, setProfessorMessage] = useState<string | null>(null);
  
  const chatInstance = useMemo<Chat>(() => initChat(), []);

  // Persist state to localStorage on change
  useEffect(() => { localStorage.setItem('authUser', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('scores', JSON.stringify(scores)); }, [scores]);
  useEffect(() => { localStorage.setItem('analysis', JSON.stringify(analysis)); }, [analysis]);
  useEffect(() => { localStorage.setItem('studyPlan', JSON.stringify(studyPlan)); }, [studyPlan]);
  useEffect(() => { localStorage.setItem('essaySubmissions', JSON.stringify(essaySubmissions)); }, [essaySubmissions]);
  useEffect(() => { localStorage.setItem('userProfile', JSON.stringify(userProfile)); }, [userProfile]);
  useEffect(() => { localStorage.setItem('dailyMission', JSON.stringify(dailyMission)); }, [dailyMission]);

  const login = useCallback(async (email: string, pass: string) => {
    const newUser: AuthUser = { id: 'user-123', name: 'Estudante', email };
    setUser(newUser);
    const storedProfile = getFromStorage<UserProfile>(`userProfile-${newUser.id}`, initialProfile);
    setUserProfile(storedProfile);
    if (!storedProfile.behavioralProfile) {
      setBehavioralState(prev => ({...prev, showModal: true}));
    }
  }, []);

  const register = useCallback(async (name: string, email: string, pass: string) => {
    const newUser: AuthUser = { id: `user-${Date.now()}`, name, email };
    setUser(newUser);
    setUserProfile(initialProfile); // Start with a fresh profile
    setBehavioralState(prev => ({...prev, showModal: true}));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setScores([]);
    setAnalysis(null);
    setStudyPlan(null);
    setEssaySubmissions([]);
    setUserProfile(initialProfile);
    setChatHistory([]);
    setProvaoState({ status: 'idle', questions: [], attempt: null, error: null });
    setDailyMission(null);
    localStorage.clear(); // Clear all user data on logout
  }, []);

  const handleSetProfessorMessage = useCallback((message: string | null) => {
    setProfessorMessage(message);
  }, []);
  
  const addXp = useCallback((xpToAdd: number, reason?: string) => {
        setUserProfile(prevProfile => {
            let newXp = prevProfile.xp + xpToAdd;
            let newLevel = prevProfile.level;
            let newXpToNextLevel = prevProfile.xpToNextLevel;

            const baseMessage = reason || `Parabéns! Você ganhou ${xpToAdd} XP!`;

            if (newXp >= prevProfile.xpToNextLevel) {
                newLevel++;
                const xpOverflow = newXp - prevProfile.xpToNextLevel;
                newXpToNextLevel = Math.floor(newLevel * 100 * 1.1);
                handleSetProfessorMessage(`UAU! ${baseMessage} E ainda subiu para o Nível ${newLevel}!`);
                return { ...prevProfile, level: newLevel, xp: xpOverflow, xpToNextLevel: newXpToNextLevel };
            } else {
                handleSetProfessorMessage(`${baseMessage} Continue assim!`);
                return { ...prevProfile, xp: newXp };
            }
        });
    }, [handleSetProfessorMessage]);

  const fetchDailyMission = useCallback(async () => {
    if (analysis && userProfile.behavioralProfile) {
      try {
        const missionData = await generateDailyMission(analysis, userProfile.behavioralProfile);
        const today = new Date().toISOString().split('T')[0];
        const newMission: DailyMission = {
          id: `mission-${today}`,
          description: missionData.description,
          relatedSubject: missionData.relatedSubject,
          isCompleted: false,
          xpValue: 25,
        };
        setDailyMission(newMission);
      } catch (e) {
        console.error("Failed to fetch daily mission", e);
      }
    }
  }, [analysis, userProfile.behavioralProfile]);

  const addScoreAndAnalyze = useCallback(async (newScoreInputs: Omit<Score, 'id' | 'date'>[]) => {
    setIsLoadingAnalysis(true);
    setError(null);
    setAnalysis(null);
    setStudyPlan(null);
    setDailyMission(null); // Clear old mission
    handleSetProfessorMessage("Recebido! Deixa comigo, estou preparando sua análise de desempenho...");

    const newScores: Score[] = newScoreInputs.map(s => ({
      ...s,
      id: `score-${Date.now()}-${Math.random()}`,
      date: new Date().toISOString().split('T')[0],
    }));

    const updatedScores = [...scores, ...newScores];
    setScores(updatedScores);

    try {
      const generatedAnalysis = await getPerformanceAnalysis(updatedScores);
      setAnalysis(generatedAnalysis);
      handleSetProfessorMessage("Análise de desempenho concluída! Agora, estou montando seu plano de estudos e sua missão de hoje...");
      
      if (generatedAnalysis) {
        if (userProfile.behavioralProfile) {
            await fetchDailyMission();
        }
        const generatedPlan = await getStudyPlan(generatedAnalysis);
        setStudyPlan(generatedPlan);
        handleSetProfessorMessage("Análise, missão e plano completos! Confira seus novos insights e recomendações.");
      }
    } catch (err) {
      console.error(err);
      setError('Falha ao analisar o desempenho. Tente novamente mais tarde.');
      handleSetProfessorMessage('Ops! Tive um problema ao gerar sua análise. Por favor, tente novamente.');
    } finally {
      setIsLoadingAnalysis(false);
    }
  }, [scores, userProfile.behavioralProfile, handleSetProfessorMessage, fetchDailyMission]);

  const fetchBehavioralQuestions = useCallback(async () => {
    setBehavioralState(prev => ({...prev, isLoading: true}));
    try {
      const questionsText = await getBehavioralQuestions();
      const questions = questionsText.map((q, i) => ({ id: `bq-${i}`, question: q }));
      setBehavioralState(prev => ({...prev, questions, isLoading: false}));
    } catch (e) {
      console.error("Failed to fetch behavioral questions", e);
      setBehavioralState(prev => ({...prev, isLoading: false, showModal: false })); // Close modal on error
      handleSetProfessorMessage("Tive um problema para carregar nosso questionário. Vamos pular por agora, mas sua experiência será mais genérica.");
    }
  }, [handleSetProfessorMessage]);

  const submitBehavioralProfile = useCallback(async (answers: { question: string, answer: string }[]) => {
    setBehavioralState(prev => ({ ...prev, isLoading: true }));
    try {
      const profile = await getBehavioralProfile(answers);
      setUserProfile(prev => ({ ...prev, behavioralProfile: profile }));
      handleSetProfessorMessage(`Entendido! Seu perfil é ${profile}. A partir de agora, vou personalizar sua jornada com base nisso.`);
      setBehavioralState(prev => ({ ...prev, showModal: false, isLoading: false }));
      if (analysis) { // If analysis already exists, generate a mission now
        await fetchDailyMission();
      }
    } catch (e) {
      console.error("Failed to submit behavioral profile", e);
      handleSetProfessorMessage("Não consegui analisar seu perfil. Não se preocupe, pode continuar usando a plataforma normalmente.");
      setBehavioralState(prev => ({ ...prev, isLoading: false, showModal: false }));
    }
  }, [analysis, handleSetProfessorMessage, fetchDailyMission]);

  const closeBehavioralModal = useCallback(() => {
    setBehavioralState(prev => ({...prev, showModal: false}));
    if(!userProfile.behavioralProfile) {
      handleSetProfessorMessage("Tudo bem! Podemos definir seu perfil depois. Sua experiência será um pouco mais genérica por enquanto.");
    }
  }, [userProfile.behavioralProfile, handleSetProfessorMessage]);

  const openBehavioralModal = useCallback(() => {
    setBehavioralState(prev => ({ ...prev, showModal: true }));
  }, []);

  const completeDailyMission = useCallback(() => {
    if (dailyMission && !dailyMission.isCompleted) {
      addXp(dailyMission.xpValue, "Missão diária concluída!");
      setDailyMission(prev => prev ? { ...prev, isCompleted: true } : null);
    }
  }, [dailyMission, addXp]);
  
  const submitEssay = useCallback(async (essay: { title: string, text: string, type: 'ia' | 'specialist' }) => {
    const submissionId = `essay-${Date.now()}`;
    setLoadingEssayIds(prev => new Set(prev).add(submissionId));
    setError(null);
    
    const specialistName = essay.type === 'specialist' ? specialistNames[Math.floor(Math.random() * specialistNames.length)] : undefined;
    const dueDate = new Date(Date.now() + 60 * 60 * 1000);

    const newSubmission: EssaySubmission = {
        id: submissionId,
        title: essay.title,
        essayText: essay.text,
        submissionDate: new Date().toISOString(),
        analysisType: essay.type,
        status: 'pending',
        specialistName,
        dueDate: essay.type === 'specialist' ? dueDate.toISOString() : undefined,
        analysis: null,
    };
    
    setEssaySubmissions(prev => [newSubmission, ...prev]);

    const performAnalysis = async () => {
        try {
            const generatedAnalysis = await getEssayAnalysis(essay.text);
            setEssaySubmissions(prev => prev.map(s => s.id === submissionId ? { ...s, status: 'completed', analysis: generatedAnalysis } : s));
            handleSetProfessorMessage(`A análise da redação "${essay.title}"${specialistName ? ` por ${specialistName}` : ''} está pronta!`);
        } catch (e) {
            console.error(e);
            setEssaySubmissions(prev => prev.map(s => s.id === submissionId ? { ...s, status: 'error' } : s));
            handleSetProfessorMessage(`Tivemos um problema ao analisar a redação "${essay.title}". Tente novamente.`);
        } finally {
            setLoadingEssayIds(prev => {
                const newSet = new Set(prev);
                newSet.delete(submissionId);
                return newSet;
            });
        }
    };
    
    if (essay.type === 'ia') {
        await performAnalysis();
    } else {
        setTimeout(performAnalysis, 30 * 1000);
    }
  }, [handleSetProfessorMessage]);

  const isEssayLoading = useCallback((id: string) => loadingEssayIds.has(id), [loadingEssayIds]);

  const sendMessage = useCallback(async (message: string) => {
    const userMessage: ChatMessage = { id: `msg-${Date.now()}`, role: 'user', text: message };
    setChatHistory(prev => [...prev, userMessage]);
    setIsChatbotLoading(true);
    setError(null);

    try {
      const responseText = await getChatbotResponse(chatInstance, message);
      const modelMessage: ChatMessage = { id: `msg-${Date.now() + 1}`, role: 'model', text: responseText };
      setChatHistory(prev => [...prev, modelMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage: ChatMessage = { id: `msg-${Date.now() + 1}`, role: 'model', text: 'Desculpe, não consigo responder agora. Tente novamente.' };
      setChatHistory(prev => [...prev, errorMessage]);
    } finally {
      setIsChatbotLoading(false);
    }
  }, [chatInstance]);

  const startQuiz = useCallback(async (subject: Subject) => {
    setQuizState({ isLoading: true, questions: [], subject, attempt: null, error: null });
    handleSetProfessorMessage(`Preparando um quiz de ${subject}... As questões aparecerão em instantes!`);
    try {
      const questionStream = generateQuizStream(subject);
      for await (const question of questionStream) {
        setQuizState(prev => ({
          ...prev,
          questions: [...(prev.questions || []), question],
        }));
      }
    } catch (e) {
      console.error(e);
      setQuizState(prev => ({ ...prev, error: 'Falha ao carregar as questões. Tente outra matéria.' }));
      handleSetProfessorMessage('Ops! Tive um problema para buscar as questões. Tente novamente.');
    } finally {
      setQuizState(prev => ({ ...prev, isLoading: false }));
    }
  }, [handleSetProfessorMessage]);

  const submitQuiz = useCallback((answers: Record<number, string>) => {
    if (!quizState.questions || !quizState.subject) return;

    let score = 0;
    quizState.questions.forEach((q, index) => {
      if (q.correctAnswer === answers[index]) {
        score++;
      }
    });

    const newAttempt: QuizAttempt = {
        id: `quiz-${Date.now()}`,
        subject: quizState.subject,
        score: score,
        totalQuestions: quizState.questions.length,
        questions: quizState.questions,
        userAnswers: Object.values(answers),
        date: new Date().toISOString(),
    };
    
    setQuizState(prev => ({ ...prev, questions: null, attempt: newAttempt }));

    const passThreshold = 6;
    if (score >= passThreshold) {
      addXp(50, `Você mandou bem no quiz de ${quizState.subject}!`);
    } else {
       handleSetProfessorMessage(`Quase lá! Você acertou ${score} de 10. Revise as respostas e tente novamente!`);
    }
  }, [quizState.questions, quizState.subject, handleSetProfessorMessage, addXp]);

  const resetQuiz = useCallback(() => {
    setQuizState({ isLoading: false, questions: null, subject: null, attempt: null, error: null });
    handleSetProfessorMessage("Escolha uma matéria para começar um novo desafio!");
  }, [handleSetProfessorMessage]);

  const startProvao = useCallback(async (numberOfQuestions: number) => {
    setProvaoState({ status: 'loading', questions: [], attempt: null, error: null });
    handleSetProfessorMessage('Preparando seu Provão... As questões já estão a caminho!');
    try {
      const questions: ProvaoQuestion[] = [];
      for await (const question of generateProvaoEnemStream(numberOfQuestions)) {
        questions.push(question);
        setProvaoState(prev => ({ ...prev, questions: [...prev.questions, question] }));
      }
      setProvaoState(prev => ({ ...prev, status: 'active' }));
      handleSetProfessorMessage('Seu Provão está pronto. Mostre o seu melhor!');
    } catch (e) {
      console.error(e);
      setProvaoState({ status: 'idle', questions: [], attempt: null, error: 'Falha ao gerar o Provão. Por favor, tente novamente.' });
      handleSetProfessorMessage('Ops, tive um problema para criar seu Provão. Tente de novo em instantes.');
    }
  }, [handleSetProfessorMessage]);

  const submitProvao = useCallback(async (answers: (string | null)[], timestamps: number[]) => {
    setProvaoState(prev => ({ ...prev, status: 'evaluating' }));
    handleSetProfessorMessage('Respostas recebidas! Agora vou corrigir seu Provão e preparar o feedback...');
    try {
      const evaluation = await evaluateProvaoEnem(provaoState.questions, answers, timestamps);
      
      let xpGained = 0;
      if (evaluation.finalScore === 100) {
        xpGained = 150;
      } else if (evaluation.finalScore > 50) {
        xpGained = 50;
      }

      if (xpGained > 0) {
        addXp(xpGained, `Nota ${evaluation.finalScore} no Provão!`);
      } else {
        handleSetProfessorMessage(`Provão corrigido! Sua nota foi ${evaluation.finalScore}. Veja a análise detalhada.`);
      }

      const newAttempt: ProvaoAttempt = {
        id: `provao-${Date.now()}`,
        date: new Date().toISOString(),
        questions: provaoState.questions,
        userAnswers: answers,
        result: { ...evaluation, xpGained },
      };
      
      setProvaoState(prev => ({ ...prev, status: 'finished', attempt: newAttempt }));
      
      const newScoreForAnalysis: Omit<Score, 'id' | 'date'> = {
        subject: Subject.SIMULADO_GERAL,
        score: evaluation.finalScore * 10, // Scale 0-100 to 0-1000
      };
      await addScoreAndAnalyze([newScoreForAnalysis]);

    } catch (e) {
      console.error(e);
      setProvaoState(prev => ({ ...prev, status: 'active', error: 'Falha ao avaliar as respostas. Tente submeter novamente.' }));
      handleSetProfessorMessage('Desculpe, tive um problema para corrigir suas respostas. Pode tentar enviar de novo?');
    }
  }, [provaoState.questions, handleSetProfessorMessage, addXp, addScoreAndAnalyze]);

  const resetProvao = useCallback(() => {
    setProvaoState({ status: 'idle', questions: [], attempt: null, error: null });
  }, []);

  const value = useMemo(() => ({
    user,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    scores,
    analysis,
    studyPlan,
    chatHistory,
    essaySubmissions,
    userProfile,
    dailyMission,
    quizState,
    provaoState,
    behavioralState,
    isLoadingAnalysis,
    isChatbotLoading,
    isEssayLoading,
    error,
    addScoreAndAnalyze,
    sendMessage,
    submitEssay,
    startQuiz,
    submitQuiz,
    resetQuiz,
    startProvao,
    submitProvao,
    resetProvao,
    professorMessage,
    setProfessorMessage: handleSetProfessorMessage,
    fetchBehavioralQuestions,
    submitBehavioralProfile,
    completeDailyMission,
    closeBehavioralModal,
    openBehavioralModal,
  }), [
    user,
    scores,
    analysis,
    studyPlan,
    chatHistory,
    essaySubmissions,
    userProfile,
    dailyMission,
    quizState,
    provaoState,
    behavioralState,
    isLoadingAnalysis,
    isChatbotLoading,
    loadingEssayIds,
    error,
    professorMessage,
    login,
    register,
    logout,
    addScoreAndAnalyze,
    sendMessage,
    submitEssay,
    startQuiz,
    submitQuiz,
    resetQuiz,
    startProvao,
    submitProvao,
    resetProvao,
    fetchBehavioralQuestions,
    submitBehavioralProfile,
    completeDailyMission,
    closeBehavioralModal,
    openBehavioralModal,
    handleSetProfessorMessage
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
      throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};