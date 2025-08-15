import React, { useState, useEffect } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Subject, QuizQuestion } from '../types';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Spinner } from '../components/ui/Spinner';
import { CheckSquareIcon } from '../components/icons';

const subjectsWithQuiz = Object.values(Subject).filter(s => s !== Subject.REDACAO);

const QuizSelection = ({ onSelect }: { onSelect: (subject: Subject) => void }) => (
    <div className="space-y-6">
        <Card>
            <h3 className="text-xl font-semibold text-white mb-4">Prática por Matéria</h3>
            <p className="text-brand-light mb-6">Escolha uma matéria para iniciar um quiz com 10 questões no estilo ENEM.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {subjectsWithQuiz.map(subject => (
                    <button
                        key={subject}
                        onClick={() => onSelect(subject)}
                        className="p-4 rounded-lg text-center font-semibold transition-all duration-200 border-2 bg-brand-secondary text-brand-light border-transparent hover:border-brand-accent-secondary hover:text-white"
                    >
                        {subject}
                    </button>
                ))}
            </div>
        </Card>
        <Card>
             <h3 className="text-xl font-semibold text-white mb-4">Plano de Simulados</h3>
             <p className="text-brand-light mb-6">Siga nosso cronograma para treinar em condições reais de prova.</p>
             <div className="space-y-4">
                <div className="p-4 bg-brand-primary rounded-lg border border-brand-gray">
                    <p className="font-bold text-brand-accent">Segunda-feira</p>
                    <p className="text-brand-text">Linguagens, Códigos e suas Tecnologias & Ciências Humanas</p>
                </div>
                <div className="p-4 bg-brand-primary rounded-lg border border-brand-gray">
                    <p className="font-bold text-brand-accent">Quarta-feira</p>
                    <p className="text-brand-text">Ciências da Natureza e suas Tecnologias</p>
                </div>
                <div className="p-4 bg-brand-primary rounded-lg border border-brand-gray">
                    <p className="font-bold text-brand-accent">Sexta-feira</p>
                    <p className="text-brand-text">Matemática e suas Tecnologias & Redação</p>
                </div>
             </div>
        </Card>
    </div>
);

const ActiveQuiz = ({ questions, subject, onSubmit, isLoading }: { questions: QuizQuestion[], subject: Subject, onSubmit: (answers: Record<number, string>) => void, isLoading: boolean }) => {
    const [answers, setAnswers] = useState<Record<number, string>>({});

    const handleAnswer = (questionIndex: number, answer: string) => {
        setAnswers(prev => ({...prev, [questionIndex]: answer}));
    };

    const allAnswered = Object.keys(answers).length === questions.length;
    const canSubmit = !isLoading && allAnswered && questions.length >= 10;

    return (
        <Card>
            <h2 className="text-2xl font-bold text-brand-accent-secondary mb-6">Quiz de {subject}</h2>
            <div className="space-y-8">
                {questions.map((q, qIndex) => (
                    <div key={qIndex} className="border-b border-brand-gray pb-6 animate-fade-in">
                        <p className="text-brand-text mb-4 font-semibold">{qIndex + 1}. {q.question}</p>
                        <div className="space-y-2">
                            {q.options.map((opt: string, oIndex: number) => (
                                <button
                                    key={oIndex}
                                    onClick={() => handleAnswer(qIndex, opt)}
                                    className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${answers[qIndex] === opt ? 'bg-brand-accent border-brand-accent text-white' : 'bg-brand-primary border-brand-gray hover:border-brand-accent'}`}
                                >
                                    {String.fromCharCode(65 + oIndex)}. {opt}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {isLoading && (
                <div className="flex items-center justify-center gap-2 mt-8 text-brand-light animate-fade-in">
                    <Spinner size="sm" />
                    <span>Gerando mais questões... ({questions.length}/10)</span>
                </div>
            )}

            <div className="mt-8 text-center">
                <Button onClick={() => onSubmit(answers)} disabled={!canSubmit}>
                    Finalizar Quiz
                </Button>
                {!canSubmit && (
                     <p className="text-sm text-brand-light mt-2">
                        {isLoading ? "Aguarde todas as questões serem geradas." : "Responda todas as questões para finalizar."}
                     </p>
                )}
            </div>
        </Card>
    );
};

const QuizResult = ({ attempt, onRetry }: { attempt: any, onRetry: () => void }) => {
    return (
        <Card>
            <h2 className="text-2xl font-bold text-white mb-2">Resultado do Quiz de {attempt.subject}</h2>
            <div className="text-center mb-6 p-4 bg-brand-primary rounded-lg">
                <p className="text-lg text-brand-light">Sua nota foi:</p>
                <p className="text-6xl font-bold text-brand-accent my-2">{attempt.score}<span className="text-4xl text-brand-light">/{attempt.totalQuestions}</span></p>
            </div>
            
            <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
                {attempt.questions.map((q: any, index: number) => {
                    const userAnswer = attempt.userAnswers[index];
                    const isCorrect = userAnswer === q.correctAnswer;
                    return (
                        <div key={index} className={`p-4 rounded-lg border-2 ${isCorrect ? 'border-brand-success/50' : 'border-red-500/50'}`}>
                            <p className="font-semibold text-brand-text mb-2">{index + 1}. {q.question}</p>
                            <p className={`font-bold ${isCorrect ? 'text-brand-success' : 'text-red-400'}`}>
                                Sua resposta: {userAnswer} {isCorrect ? ' (Correta)' : ` (Incorreta - Correta: ${q.correctAnswer})`}
                            </p>
                            {!isCorrect && <p className="text-sm text-brand-light mt-2 bg-brand-primary p-2 rounded"><strong>Explicação:</strong> {q.explanation}</p>}
                        </div>
                    )
                })}
            </div>

            <div className="mt-8 text-center">
                <Button onClick={onRetry}>Praticar Novamente</Button>
            </div>
        </Card>
    );
};

export default function Questoes() {
    const { quizState, startQuiz, submitQuiz, resetQuiz, setProfessorMessage } = useAppContext();

    useEffect(() => {
        setProfessorMessage("Bem-vindo à arena de treino! Escolha uma matéria e teste seus conhecimentos para ganhar XP.");
        return () => {
            // Only reset if a quiz is not in progress or finished
            if(!quizState.isLoading && !quizState.attempt){
                resetQuiz();
            }
        };
    }, [setProfessorMessage]);


    if (quizState.isLoading && (!quizState.questions || quizState.questions.length === 0)) {
        return (
            <div className="flex flex-col justify-center items-center h-full text-center">
                <Spinner size="lg" />
                <p className="mt-4 text-brand-light">Preparando seu quiz de {quizState.subject}...</p>
            </div>
        );
    }
    
    if (quizState.error) {
         return (
             <Card className="text-center">
                 <h2 className="text-2xl font-bold text-red-400 mb-4">Erro!</h2>
                 <p className="text-brand-light mb-4">{quizState.error}</p>
                 <Button onClick={resetQuiz}>Voltar</Button>
             </Card>
         );
    }
    
    if (quizState.attempt) {
        return <QuizResult attempt={quizState.attempt} onRetry={resetQuiz} />;
    }

    if (quizState.questions && quizState.subject) {
        return <ActiveQuiz 
                    questions={quizState.questions} 
                    subject={quizState.subject} 
                    onSubmit={submitQuiz} 
                    isLoading={quizState.isLoading}
                />;
    }

    return <QuizSelection onSelect={startQuiz} />;
}