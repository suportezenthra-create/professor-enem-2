import React from 'react';
import { Card } from './ui/Card';
import { TargetIcon } from './icons';
import { Button } from './ui/Button';
import { useAppContext } from '../hooks/useAppContext';

export default function DailyMission() {
    const { dailyMission, completeDailyMission, userProfile, analysis } = useAppContext();

    if (!analysis || !userProfile.behavioralProfile) {
        return (
            <Card className="bg-brand-secondary/50 border-brand-gray text-center animate-fade-in">
                 <h2 className="text-xl font-bold text-white mb-2">Sua Primeira Missão</h2>
                 <p className="text-brand-light">Adicione as notas do seu primeiro simulado para eu criar uma missão diária personalizada para você!</p>
            </Card>
        );
    }
    
    if (!dailyMission) {
        return (
             <Card className="bg-brand-secondary/50 border-brand-gray text-center animate-fade-in">
                 <div className="flex justify-center items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-brand-accent"></div>
                    <p className="ml-3 text-brand-light">Gerando sua missão de hoje...</p>
                 </div>
            </Card>
        );
    }

    return (
        <Card className="border-l-4 border-brand-accent animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                        <TargetIcon className="w-6 h-6 text-brand-accent" />
                        <h2 className="text-xl font-bold text-white">Sua Missão do Dia</h2>
                    </div>
                    <p className="text-brand-light ml-9">
                        Foco em <span className="font-bold text-brand-accent-secondary">{dailyMission.relatedSubject}</span>: {dailyMission.description}
                    </p>
                </div>
                {dailyMission.isCompleted ? (
                    <div className="text-center md:text-right">
                        <p className="font-bold text-brand-success">Missão Concluída!</p>
                        <p className="text-sm text-brand-light">+{dailyMission.xpValue} XP ganhos</p>
                    </div>
                ) : (
                    <Button onClick={completeDailyMission} className="w-full md:w-auto">
                        Concluir Missão (+{dailyMission.xpValue} XP)
                    </Button>
                )}
            </div>
        </Card>
    );
}