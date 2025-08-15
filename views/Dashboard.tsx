import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import ProgressChart from '../components/ProgressChart';
import ScoreInputModal from '../components/ScoreInputModal';
import { TargetIcon, TrendingUpIcon, ClipboardCheckIcon } from '../components/icons';
import { DashboardLoadingSkeleton } from '../components/DashboardLoadingSkeleton';
import DailyMission from '../components/DailyMission';

export default function Dashboard() {
  const { user, scores, analysis, isLoadingAnalysis, error, addScoreAndAnalyze, setProfessorMessage } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const hasSeenTutorial = localStorage.getItem('hasSeenTutorial');
    const timer = setTimeout(() => {
       if (!hasSeenTutorial) {
        setProfessorMessage(`Boas-vindas, ${user?.name}! Sou seu mentor, o Professor Coruja. Preparei um tour rápido para você. Vamos nessa?`);
       } else if (scores.length === 0 && !isLoadingAnalysis) {
        setProfessorMessage(`Olá, ${user?.name}! Que tal adicionarmos as notas do seu último simulado ou fazer um Provão ENEM para começar?`);
       } else if (analysis) {
        setProfessorMessage("Seu painel está pronto! Dê uma olhada na sua evolução e nos pontos que vamos focar.");
       }
    }, 1500);
    return () => clearTimeout(timer);
  }, [scores, analysis, isLoadingAnalysis, setProfessorMessage, user]);

  const totalSimulados = new Set(scores.map(s => s.date)).size;

  const handleAddScores = async (newScores: any) => {
    await addScoreAndAnalyze(newScores);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {isModalOpen && (
        <ScoreInputModal
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAddScores}
          isLoading={isLoadingAnalysis}
        />
      )}
      
      <DailyMission />

      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-3xl font-bold text-white text-center md:text-left">Seu Painel de Progresso</h2>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <Button onClick={() => setIsModalOpen(true)} className="w-full" variant="secondary">Adicionar Simulado</Button>
          <Button onClick={() => navigate('/provao-enem')} className="w-full flex items-center justify-center gap-2">
            <ClipboardCheckIcon />
            Fazer Provão ENEM
          </Button>
        </div>
      </div>

      {error && <Card className="bg-red-500/20 border border-red-500 text-red-300"><p>{error}</p></Card>}
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
            <h3 className="text-lg font-semibold text-brand-light mb-2">Total de Simulados</h3>
            <p className="text-4xl font-bold text-white">{totalSimulados}</p>
        </Card>
        <Card>
            <h3 className="text-lg font-semibold text-brand-light mb-2">Próximo Foco</h3>
            <p className="text-2xl font-bold text-brand-accent-secondary">{analysis?.weaknesses[0] || 'N/A'}</p>
        </Card>
        <Card>
            <h3 className="text-lg font-semibold text-brand-light mb-2">Ponto Forte</h3>
            <p className="text-2xl font-bold text-brand-accent">{analysis?.strengths[0] || 'N/A'}</p>
        </Card>
      </div>
      
      <ProgressChart data={scores} />

      <Card>
        <h3 className="text-xl font-bold mb-4 text-white">Análise do seu Mentor</h3>
        {isLoadingAnalysis && <DashboardLoadingSkeleton />}
        
        {!isLoadingAnalysis && !analysis && (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <p className="text-brand-light">Adicione as notas do seu último simulado para receber uma análise detalhada e um plano de estudos personalizado.</p>
          </div>
        )}

        {analysis && (
          <div className="space-y-6">
            <div>
              <h4 className="font-bold text-lg text-white mb-2">Resumo</h4>
              <p className="text-brand-light">{analysis.summary}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-lg text-brand-success mb-2 flex items-center"><TrendingUpIcon className="mr-2"/>Pontos Fortes</h4>
                <ul className="list-disc list-inside space-y-1 text-brand-light">
                  {analysis.strengths.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-lg text-brand-warning mb-2 flex items-center"><TargetIcon className="mr-2"/>Pontos a Melhorar</h4>
                <ul className="list-disc list-inside space-y-1 text-brand-light">
                  {analysis.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                </ul>
              </div>
            </div>
             <div>
              <h4 className="font-bold text-lg text-brand-accent mb-2">Recomendações</h4>
              <ul className="list-disc list-inside space-y-1 text-brand-light">
                {analysis.recommendations.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}