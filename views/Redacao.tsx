import React, { useState, useEffect } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Spinner } from '../components/ui/Spinner';
import { EssaySubmission } from '../types';

const CountdownTimer = ({ dueDate }: { dueDate: string }) => {
    const calculateTimeLeft = () => {
        const difference = +new Date(dueDate) - +new Date();
        let timeLeft: { minutes?: number, seconds?: number } = {};

        if (difference > 0) {
            timeLeft = {
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearTimeout(timer);
    });

    return (
        <span className="font-mono bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded">
            {timeLeft.minutes?.toString().padStart(2, '0')}:{timeLeft.seconds?.toString().padStart(2, '0')}
        </span>
    );
};


const AnalysisResult = ({ submission }: { submission: EssaySubmission }) => {
    if (!submission.analysis) return null;
    const { analysis } = submission;
    const getScoreColor = (score: number) => {
        if (score >= 800) return 'text-brand-success';
        if (score >= 600) return 'text-brand-accent-secondary';
        if (score >= 400) return 'text-brand-warning';
        return 'text-red-500';
    }

    return (
        <Card className="mt-4 border-l-4 border-brand-accent animate-fade-in">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">Análise de "{submission.title}"</h3>
                <div className="text-right">
                    <p className="font-semibold text-brand-light">Nota Geral</p>
                    <p className={`text-3xl font-bold ${getScoreColor(analysis.overallScore)}`}>{analysis.overallScore}</p>
                </div>
            </div>

            <div className="mt-6 space-y-4">
                {analysis.competencies.map((c, i) => (
                    <div key={i} className="pb-2">
                        <div className="flex justify-between items-baseline">
                           <h4 className="font-semibold text-brand-accent-secondary">{c.name}</h4>
                           <p className="text-lg font-bold text-white">{c.score} / 200</p>
                        </div>
                        <p className="text-sm text-brand-light mt-1">{c.feedback}</p>
                    </div>
                ))}
            </div>

            <div className="mt-6 space-y-4">
                 <div>
                    <h4 className="font-bold text-lg text-green-400 mb-2">Pontos Fortes</h4>
                    <p className="text-brand-light">{analysis.strengths}</p>
                </div>
                 <div>
                    <h4 className="font-bold text-lg text-yellow-400 mb-2">Pontos a Melhorar</h4>
                    <p className="text-brand-light">{analysis.weaknesses}</p>
                </div>
                 <div>
                    <h4 className="font-bold text-lg text-brand-accent mb-2">Sugestões de Melhoria</h4>
                    <p className="text-brand-light">{analysis.suggestions}</p>
                </div>
            </div>
        </Card>
    );
};


export default function Redacao() {
    const { submitEssay, essaySubmissions, isEssayLoading, setProfessorMessage } = useAppContext();
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');
    const [selectedSubmissionId, setSelectedSubmissionId] = useState<string | null>(null);

    useEffect(() => {
        setProfessorMessage("Pronto para aprimorar sua escrita? Envie sua redação para uma análise detalhada!");
    }, [setProfessorMessage]);

    const handleSubmit = async (type: 'ia' | 'specialist') => {
        if (!title.trim() || !text.trim()) {
            setProfessorMessage("Opa, parece que você esqueceu o título ou o texto da redação.");
            return;
        }
        
        const loadingMessage = type === 'ia' 
            ? `Analisando sua redação "${title}"... Um instante!` 
            : `Sua redação "${title}" foi enviada! Nosso especialista já vai começar a análise.`;
        setProfessorMessage(loadingMessage);

        await submitEssay({ title, text, type });
        setTitle('');
        setText('');
    };

    const isSubmitting = essaySubmissions.some(s => isEssayLoading(s.id));
    const selectedSubmission = essaySubmissions.find(s => s.id === selectedSubmissionId);

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-white">Correção de Redação</h2>
                <p className="text-brand-light mt-1">Submeta sua redação e receba uma análise completa para aprimorar sua nota.</p>
            </div>

            <Card>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="essay-title" className="block text-sm font-medium text-brand-light mb-1">Título da Redação</label>
                        <input
                            id="essay-title"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Ex: Os desafios da educação a distância"
                            className="w-full bg-brand-primary border border-brand-gray rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none"
                        />
                    </div>
                    <div>
                        <label htmlFor="essay-text" className="block text-sm font-medium text-brand-light mb-1">Texto da Redação</label>
                        <textarea
                            id="essay-text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            rows={10}
                            placeholder="Cole ou digite sua redação aqui..."
                            className="w-full bg-brand-primary border border-brand-gray rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none"
                        />
                    </div>
                    <div className="flex flex-col md:flex-row justify-end gap-4 pt-4">
                        <Button onClick={() => handleSubmit('ia')} disabled={isSubmitting} variant="secondary">Análise Rápida (IA)</Button>
                        <Button onClick={() => handleSubmit('specialist')} isLoading={isSubmitting}>Análise com Especialista (~60min)</Button>
                    </div>
                </div>
            </Card>

            <Card>
                <h3 className="text-xl font-bold text-white mb-4">Histórico de Correções</h3>
                {essaySubmissions.length === 0 ? (
                     <p className="text-brand-light text-center py-4">Nenhuma redação enviada ainda.</p>
                ) : (
                    <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                       {essaySubmissions.map(s => (
                           <div key={s.id} onClick={() => s.status === 'completed' && setSelectedSubmissionId(s.id)} className={`p-4 rounded-lg flex justify-between items-center transition-all duration-200 ${s.status === 'completed' ? 'bg-brand-secondary hover:bg-brand-gray cursor-pointer' : 'bg-brand-gray'}`}>
                                <div>
                                    <p className="font-semibold text-white">{s.title}</p>
                                    <p className="text-sm text-brand-light">Enviado em: {new Date(s.submissionDate).toLocaleDateString('pt-BR')}</p>
                                </div>
                                <div className="text-right">
                                    {isEssayLoading(s.id) || s.status === 'pending' ? (
                                        <div className="flex items-center gap-2 text-yellow-400">
                                            <Spinner size="sm" />
                                            {s.analysisType === 'specialist' && s.dueDate && <CountdownTimer dueDate={s.dueDate} />}
                                            {!s.dueDate && <span>Analisando...</span>}
                                        </div>
                                    ) : s.status === 'error' ? (
                                        <p className="text-red-400 font-semibold">Erro</p>
                                    ) : (
                                        <p className="font-bold text-lg text-brand-accent">{s.analysis?.overallScore}</p>
                                    )}
                                </div>
                           </div>
                       ))}
                    </div>
                )}
            </Card>
            
            {selectedSubmission && <AnalysisResult submission={selectedSubmission} />}

        </div>
    );
}