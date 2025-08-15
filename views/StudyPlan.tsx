import React, { useEffect } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Card } from '../components/ui/Card';
import { CalendarIcon } from '../components/icons';
import { StudyPlanLoadingSkeleton } from '../components/StudyPlanLoadingSkeleton';

export default function StudyPlan() {
  const { studyPlan, isLoadingAnalysis, setProfessorMessage } = useAppContext();

  useEffect(() => {
    if (isLoadingAnalysis) {
      setProfessorMessage("Estou montando seu plano de estudos personalizado com base na sua análise. Um momento!");
    } else if (studyPlan) {
      setProfessorMessage("Seu plano de 7 dias está pronto! Vamos focar nos pontos certos para decolar.");
    } else {
      setProfessorMessage("Ainda não temos um plano. Vá ao Dashboard e adicione suas notas para eu criar um para você!");
    }
  }, [studyPlan, isLoadingAnalysis, setProfessorMessage]);


  if (isLoadingAnalysis) {
    return <StudyPlanLoadingSkeleton />;
  }

  if (!studyPlan) {
    return (
      <Card className="text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Nenhum Plano de Estudo Disponível</h2>
        <p className="text-brand-light">Vá para o Dashboard, adicione as notas do seu simulado e eu criarei um plano de estudos focado em suas necessidades.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white">Sua Missão para os Próximos 7 Dias</h2>
        <p className="text-brand-light mt-1">Um plano focado em seus pontos fracos para maximizar seu desempenho.</p>
      </div>
      <div className="space-y-6">
        {studyPlan.map((dayPlan, index) => (
          <Card key={index} className="border-l-4 border-brand-accent">
            <h3 className="text-xl font-bold text-brand-accent mb-4 flex items-center">
              <CalendarIcon className="mr-3"/>
              {dayPlan.day}
            </h3>
            <div className="divide-y divide-brand-gray">
              {dayPlan.tasks.map((task, taskIndex) => (
                <div key={taskIndex} className="py-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                  <div className="col-span-1">
                    <p className="font-semibold text-white">{task.subject}</p>
                    <p className="text-sm text-brand-light">{task.duration}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-brand-text">{task.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}