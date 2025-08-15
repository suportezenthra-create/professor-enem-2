import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { BrainCircuitIcon } from '../components/icons';
import { BehavioralProfile } from '../types';

const profileDetails = {
    [BehavioralProfile.PRAGMATICO]: {
        title: "Perfil Pragmático: Mão na Massa",
        description: "Você aprende melhor fazendo. Gosta de aplicar conceitos em exercícios práticos, ver exemplos reais e pular direto para a ação. A teoria é importante, mas só depois de entender como ela funciona no mundo real.",
        tips: [
            "Priorize listas de exercícios e simulados.",
            "Use flashcards para memorizar fórmulas e conceitos rápidos.",
            "Tente ensinar um conceito para outra pessoa para solidificar seu aprendizado."
        ]
    },
    [BehavioralProfile.TEORICO]: {
        title: "Perfil Teórico: O Mestre dos Conceitos",
        description: "Você precisa entender o 'porquê' das coisas. Gosta de aulas expositivas, leituras aprofundadas e de construir uma base de conhecimento sólida antes de partir para a prática. A estrutura conceitual é seu ponto de partida.",
        tips: [
            "Dedique tempo para ler a teoria antes dos exercícios.",
            "Assista a videoaulas completas sobre os assuntos.",
            "Crie resumos e esquemas conceituais para conectar as ideias."
        ]
    },
    [BehavioralProfile.VISUAL]: {
        title: "Perfil Visual: O Arquiteto de Ideias",
        description: "Você aprende com o que vê. Gráficos, mapas mentais, vídeos, cores e diagramas são suas ferramentas mais poderosas. Uma imagem bem construída vale mais do que mil palavras para o seu cérebro.",
        tips: [
            "Use e abuse de mapas mentais para organizar os tópicos.",
            "Transforme listas de informações em diagramas ou infográficos.",
            "Utilize canetas coloridas para destacar pontos importantes em seus resumos."
        ]
    },
    [BehavioralProfile.ORGANIZADO]: {
        title: "Perfil Organizado: O Estrategista",
        description: "Você prospera com estrutura e planejamento. Checklists, cronogramas e um ambiente de estudo limpo e previsível são essenciais para sua produtividade. A ordem externa ajuda a manter sua mente focada.",
        tips: [
            "Siga seu plano de estudos à risca.",
            "Use um planner ou aplicativo para organizar suas tarefas e prazos.",
            "Crie checklists de revisão para cada matéria antes das provas."
        ]
    }
};


export default function Perfil() {
    const { userProfile, openBehavioralModal } = useAppContext();
    
    const profile = userProfile.behavioralProfile;

    const handleRetakeTest = () => {
        openBehavioralModal();
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-white">Análise de Perfil Comportamental</h2>
                <p className="text-brand-light mt-1">Entenda seu estilo de aprendizagem para estudar de forma mais inteligente.</p>
            </div>

            {profile ? (
                <Card className="border-l-4 border-brand-accent-secondary">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="bg-brand-accent-secondary/20 p-4 rounded-full">
                           <BrainCircuitIcon className="w-12 h-12 text-brand-accent-secondary" />
                        </div>
                        <div className="flex-1 text-center md:text-left">
                            <p className="text-brand-light">Seu Perfil de Aprendizagem é:</p>
                            <h3 className="text-3xl font-bold text-white">{profileDetails[profile].title}</h3>
                        </div>
                    </div>

                    <div className="mt-8 space-y-6">
                        <div>
                            <h4 className="font-semibold text-lg text-white mb-2">Descrição do Perfil</h4>
                            <p className="text-brand-light">{profileDetails[profile].description}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-lg text-white mb-2">Dicas de Estudo para Você</h4>
                            <ul className="list-disc list-inside space-y-2 text-brand-light">
                               {profileDetails[profile].tips.map((tip, i) => <li key={i}>{tip}</li>)}
                            </ul>
                        </div>
                    </div>
                    <div className="mt-8 text-center border-t border-brand-gray pt-6">
                        <p className="text-brand-light mb-4">Sente que seu estilo mudou? Você pode refazer a análise a qualquer momento.</p>
                        <Button onClick={handleRetakeTest} variant="secondary">
                            Refazer Análise de Perfil
                        </Button>
                    </div>

                </Card>
            ) : (
                <Card className="text-center">
                    <div className="flex justify-center mb-4">
                        <BrainCircuitIcon className="w-16 h-16 text-brand-accent-secondary" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Defina seu Perfil de Aprendizagem!</h3>
                    <p className="text-brand-light mb-6">Responda a um questionário rápido para que a plataforma se adapte ao seu jeito de estudar.</p>
                    <Button onClick={handleRetakeTest}>
                        Fazer Análise de Perfil
                    </Button>
                </Card>
            )}
        </div>
    );
}