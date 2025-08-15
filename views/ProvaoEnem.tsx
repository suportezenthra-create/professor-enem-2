import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Spinner } from '../components/ui/Spinner';
import { ProvaoQuestion } from '../types';
import { ClipboardCheckIcon, TargetIcon } from '../components/icons';

const Introduction = ({ onStart }: { onStart: (numberOfQuestions: number) => void }) => {
    const [numberOfQuestions, setNumberOfQuestions] = useState(10);

    return (
        <Card className="text-center animate-fade-in">
            <div className="flex justify-center mb-6">
                <div className="bg-brand-accent p-3 rounded-full shadow-lg">
                    <ClipboardCheckIcon className="w-12 h-12 text-white" />
                </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Provão ENEM: Simulação Real</h2>
            <p className="text-brand-light max-w-2xl mx-auto mb-6">
                Enfrente o desafio em condições reais de prova, com cronômetro e análise de desempenho detalhada, incluindo seu ritmo e foco!
            </p>

            <div className="max-w-md mx-auto my-8">
                <label htmlFor="question-slider" className="block text-lg font-semibold text-white mb-2">
                    Número de Questões: <span className="text-brand-accent">{numberOfQuestions}</span>
                </label>
                <input
                    id="question-slider"
                    type="range"
                    min="1"
                    max="40"
                    value={numberOfQuestions}
                    onChange={(e) => setNumberOfQuestions(parseInt(e.target.value, 10))}
                    className="w-full h-2 bg-brand-gray rounded-lg appearance-none cursor-pointer accent-brand-accent-secondary"
                />
                 <p className="text-sm text-brand-light mt-2">Tempo estimado: ~{numberOfQuestions * 3} minutos.</p>
            </div>

            <div className="bg-brand-primary p-4 rounded-lg border border-brand-gray mb-8">
                <h3 className="font-bold text-brand-accent-secondary mb-2">Sistema de Recompensas</h3>
                <p className="text-brand-text">Nota acima de 50: <span className="font-bold text-white">50 XP</span></p>
                <p className="text-brand-text">Gabarito (Nota 100): <span className="font-bold text-white">150 XP</span></p>
            </div>
            <Button onClick={() => onStart(numberOfQuestions)}>Começar Provão com {numberOfQuestions} questões</Button>
        </Card>
    );
};

const Timer = ({ duration, onTimeUp }: { duration: number, onTimeUp: () => void}) => {
    const [timeLeft, setTimeLeft] = useState(duration);

    useEffect(() => {
        if (timeLeft <= 0) {
            onTimeUp();
            return;
        }

        const intervalId = setInterval(() => {
            setTimeLeft(timeLeft - 1);
        }, 1000);

        return () => clearInterval(intervalId);
    }, [timeLeft, onTimeUp]);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    
    const isLowTime = timeLeft < 60;

    return (
        <div className={`text-2xl font-bold font-mono ${isLowTime ? 'text-red-500 animate-pulse' : 'text-white'}`}>
            {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
        </div>
    );
};

const ActiveProvao = ({ questions, onSubmit }: { questions: ProvaoQuestion[], onSubmit: (answers: (string | null)[], timestamps: number[]) => void }) => {
    const [answers, setAnswers] = useState<(string | null)[]>(Array(questions.length).fill(null));
    const [timestamps, setTimestamps] = useState<number[]>([Date.now()]);
    const submitRef = useRef(onSubmit);
    submitRef.current = onSubmit;

    const durationInSeconds = questions.length * 3 * 60; // 3 minutes per question

    const handleAnswerChange = (index: number, value: string) => {
        const newAnswers = [...answers];
        newAnswers[index] = value;
        setAnswers(newAnswers);
        
        // Record timestamp on first interaction with a question
        if (timestamps.length <= index + 1) {
            const newTimestamps = [...timestamps];
            newTimestamps[index + 1] = Date.now();
            setTimestamps(newTimestamps);
        }
    };
    
    const handleTimeUp = () => {
        // Add final timestamp for submission
        const finalTimestamps = [...timestamps, Date.now()];
        submitRef.current(answers, finalTimestamps);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalTimestamps = [...timestamps, Date.now()];
        onSubmit(answers, finalTimestamps);
    }

    const isAllAnswered = answers.every(a => a !== null && a.trim() !== '');

    return (
        <Card>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-brand-accent-secondary">Provão em Andamento</h2>
                <Timer duration={durationInSeconds} onTimeUp={handleTimeUp} />
            </div>
            <form onSubmit={handleSubmit} className="space-y-8">
                {questions.map((q, index) => (
                    <div key={index} className="border-b border-brand-gray pb-6 animate-fade-in">
                        <p className="text-brand-text mb-4">
                            <span className="font-bold text-brand-accent">{q.subject}</span> - Questão {index + 1} de {questions.length}
                        </p>
                        <p className="font-semibold text-white mb-4">{q.question}</p>
                        {q.type === 'multiple-choice' && q.options ? (
                            <div className="space-y-2">
                                {q.options.map((opt, optIndex) => (
                                    <button
                                        type="button"
                                        key={optIndex}
                                        onClick={() => handleAnswerChange(index, opt)}
                                        className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${answers[index] === opt ? 'bg-brand-accent border-brand-accent text-white' : 'bg-brand-primary border-brand-gray hover:border-brand-accent'}`}
                                    >
                                        {String.fromCharCode(65 + optIndex)}. {opt}
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <textarea
                                value={answers[index] || ''}
                                onChange={(e) => handleAnswerChange(index, e.target.value)}
                                rows={5}
                                placeholder="Digite sua resposta aqui..."
                                className="w-full bg-brand-primary border border-brand-gray rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none"
                            />
                        )}
                    </div>
                ))}
                <div className="mt-8 text-center">
                    <Button type="submit" disabled={!isAllAnswered}>
                        Finalizar e Corrigir Provão
                    </Button>
                    {!isAllAnswered && <p className="text-sm text-brand-light mt-2">Responda todas as questões para finalizar.</p>}
                </div>
            </form>
        </Card>
    );
};

const Results = ({ attempt, onReset }: { attempt: any, onReset: () => void }) => {
    const navigate = useNavigate();
    const getScoreColor = (score: number) => {
        if (score >= 90) return 'text-brand-success';
        if (score >= 70) return 'text-brand-accent-secondary';
        if (score >= 50) return 'text-brand-warning';
        return 'text-red-500';
    };

    return (
        <Card className="animate-fade-in">
            <h2 className="text-3xl font-bold text-white mb-2">Resultado do Provão</h2>
             <div className="text-center mb-6 p-4 bg-brand-primary rounded-lg">
                <p className="text-lg text-brand-light">Sua nota final foi:</p>
                <p className={`text-7xl font-bold my-2 ${getScoreColor(attempt.result.finalScore)}`}>{attempt.result.finalScore}<span className="text-5xl text-brand-light">/100</span></p>
                {attempt.result.xpGained > 0 && <p className="font-bold text-brand-accent">+ {attempt.result.xpGained} XP ganhos!</p>}
            </div>

            <Card className="mb-6 bg-brand-primary border-brand-accent-secondary">
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><TargetIcon className="text-brand-accent-secondary"/>Análise de Foco e Ritmo</h3>
                <p className="text-brand-light">{attempt.result.staminaAnalysis}</p>
            </Card>

            <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
                <h3 className="text-xl font-bold text-white mb-4">Análise das Questões</h3>
                {attempt.questions.map((q: any, index: number) => {
                    const userAnswer = attempt.userAnswers[index];
                    const feedback = attempt.result.feedbackPerQuestion[index];
                    const isCorrect = feedback.isCorrect;
                    return (
                        <div key={index} className={`p-4 rounded-lg border-2 ${isCorrect ? 'border-green-500/50' : 'border-red-500/50'}`}>
                            <p className="font-semibold text-brand-text mb-2">{index + 1}. {q.question}</p>
                            <div className="bg-brand-primary p-3 rounded-lg my-2">
                                <p className="text-sm text-brand-light">Sua resposta:</p>
                                <p className="text-white">{userAnswer || 'Não respondida'}</p>
                            </div>
                            <div className={`p-3 rounded-lg ${isCorrect ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                                <p className={`font-bold ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                                    {isCorrect ? 'Correto' : 'Incorreto'}
                                </p>
                                <p className="text-sm text-brand-light mt-1">{feedback.feedback}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                <Button onClick={onReset} variant="secondary">Fazer Outro Provão</Button>
                <Button onClick={() => navigate('/dashboard')}>Ver meu Progresso</Button>
            </div>
        </Card>
    );
};


export default function ProvaoEnem() {
    const { provaoState, startProvao, submitProvao, resetProvao, setProfessorMessage } = useAppContext();
    
    useEffect(() => {
        setProfessorMessage("Bem-vindo ao Provão! Um desafio completo para testar seus conhecimentos e te deixar mais perto da aprovação.");
        return () => {
            // Reset state if user navigates away before finishing
            if (provaoState.status !== 'finished') {
                resetProvao();
            }
        };
    }, [setProfessorMessage]);

    const renderContent = () => {
        switch (provaoState.status) {
            case 'idle':
                return <Introduction onStart={startProvao} />;
            case 'loading':
                return (
                    <div className="flex flex-col justify-center items-center h-full text-center">
                        <Spinner size="lg" />
                        <p className="mt-4 text-brand-light">Gerando seu Provão exclusivo...</p>
                        {provaoState.questions.length > 0 && (
                            <p className="text-sm text-brand-light">Questões geradas: {provaoState.questions.length}</p>
                        )}
                    </div>
                );
            case 'active':
                return <ActiveProvao questions={provaoState.questions} onSubmit={submitProvao} />;
            case 'evaluating':
                 return (
                    <div className="flex flex-col justify-center items-center h-full text-center">
                        <Spinner size="lg" />
                        <p className="mt-4 text-brand-light">Corrigindo seu Provão...</p>
                        <p className="text-sm text-brand-light">A IA está analisando cada uma de suas respostas, seu foco e seu ritmo.</p>
                    </div>
                );
            case 'finished':
                if (provaoState.attempt) {
                    return <Results attempt={provaoState.attempt} onReset={resetProvao} />;
                }
                return null; // Should not happen
            default:
                return null;
        }
    };

    return (
        <div className="space-y-8">
            {provaoState.error && (
                <Card className="bg-red-500/20 border border-red-500 text-red-300 text-center">
                    <p>{provaoState.error}</p>
                    <Button onClick={resetProvao} className="mt-4">Tentar Novamente</Button>
                </Card>
            )}
            {renderContent()}
        </div>
    );
}