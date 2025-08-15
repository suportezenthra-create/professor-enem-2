import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Spinner } from './ui/Spinner';
import { BrainCircuitIcon } from './icons';
import { useAppContext } from '../hooks/useAppContext';

export default function BehavioralProfileModal() {
    const { behavioralState, submitBehavioralProfile, closeBehavioralModal } = useAppContext();
    const [answers, setAnswers] = useState<Record<string, string>>({});

    const handleAnswerChange = (questionId: string, answer: string) => {
        setAnswers(prev => ({...prev, [questionId]: answer}));
    };

    const handleSubmit = () => {
        if (Object.keys(answers).length !== behavioralState.questions.length) {
            // Optional: Add user feedback about answering all questions
            return;
        }
        const formattedAnswers = behavioralState.questions.map(q => ({
            question: q.question,
            answer: answers[q.id] || ""
        }));
        submitBehavioralProfile(formattedAnswers);
    };

    const canSubmit = Object.keys(answers).length === behavioralState.questions.length && 
                      Object.values(answers).every(a => a.trim() !== '');

    return (
        <div className="fixed inset-0 bg-black/90 flex justify-center items-center z-[100] p-4 animate-fade-in">
            <Card className="w-full max-w-2xl relative border-brand-accent-secondary animate-slide-in-up">
                <div className="p-6">
                    <div className="flex flex-col items-center text-center mb-6">
                         <div className="bg-brand-accent-secondary/20 p-4 rounded-full mb-4">
                            <BrainCircuitIcon className="w-12 h-12 text-brand-accent-secondary" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Vamos personalizar sua jornada!</h2>
                        <p className="text-brand-light">Responda a estas 5 perguntas rápidas para que eu possa entender seu estilo de estudo e criar a melhor experiência para você.</p>
                    </div>

                    {behavioralState.isLoading && behavioralState.questions.length === 0 ? (
                        <div className="flex justify-center items-center h-48">
                            <Spinner />
                        </div>
                    ) : (
                        <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2">
                            {behavioralState.questions.map((q, index) => (
                                <div key={q.id}>
                                    <label htmlFor={q.id} className="block font-semibold text-brand-text mb-2">{index + 1}. {q.question}</label>
                                    <textarea
                                        id={q.id}
                                        rows={3}
                                        value={answers[q.id] || ''}
                                        onChange={e => handleAnswerChange(q.id, e.target.value)}
                                        className="w-full bg-brand-primary border border-brand-gray rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-accent-secondary focus:outline-none"
                                        placeholder="Seja breve e direto(a)..."
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                    
                    <div className="flex flex-col sm:flex-row justify-end gap-4 mt-8">
                        <Button 
                            variant="secondary" 
                            onClick={closeBehavioralModal} 
                            disabled={behavioralState.isLoading}
                        >
                            Pular por agora
                        </Button>
                        <Button 
                            onClick={handleSubmit} 
                            isLoading={behavioralState.isLoading}
                            disabled={!canSubmit || behavioralState.isLoading}
                        >
                            Definir meu Perfil
                        </Button>
                    </div>
                </div>
            </Card>
        </div>
    );
}