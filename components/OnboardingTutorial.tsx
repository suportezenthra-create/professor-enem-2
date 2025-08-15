import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { ProfessorIcon, XIcon } from './icons';

const steps = [
    {
        title: "Boas-vindas ao Professor ENEM!",
        text: "Eu sou o Prof. Coruja, seu mentor nesta jornada. Vou te mostrar rapidamente como tudo funciona por aqui. Vamos começar?",
    },
    {
        title: "Dashboard: Seu Painel",
        text: "Aqui no Dashboard, você visualiza seu progresso geral, pontos fortes, fracos e as recomendações que preparo para você após cada simulado.",
    },
    {
        title: "Plano de Estudo: Sua Missão",
        text: "Com base na sua análise, eu crio um plano de estudos semanal focado exatamente no que você precisa melhorar para decolar.",
    },
    {
        title: "Conteúdos: Biblioteca do Saber",
        text: "Tem dúvida em algum tópico? É só vir aqui, selecionar a matéria, o assunto, e eu te explico na hora!",
    },
    {
        title: "Redação: Rumo à nota 1000!",
        text: "Envie suas redações para correção e receba uma análise detalhada, seja ela instantânea ou feita por um de nossos especialistas.",
    },
    {
        title: "Questões: Prática Leva à Perfeição!",
        text: "Aqui você pratica com questões no estilo ENEM, ganha XP e sobe de nível! É a sua arena de treinamento.",
    },
    {
        title: "Tudo Pronto!",
        text: "Agora você já conhece os cantos da casa. Lembre-se, estou sempre aqui no cantinho da tela para te ajudar. Vamos com tudo rumo à aprovação!",
    },
];

interface OnboardingTutorialProps {
    onFinish: () => void;
}

export default function OnboardingTutorial({ onFinish }: OnboardingTutorialProps) {
    const [currentStep, setCurrentStep] = useState(0);

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            onFinish();
        }
    };

    const step = steps[currentStep];

    return (
        <div className="fixed inset-0 bg-black/90 flex justify-center items-center z-[100] p-4 animate-fade-in">
            <Card className="w-full max-w-md relative border-brand-accent-secondary text-center animate-slide-in-up">
                <button onClick={onFinish} className="absolute top-4 right-4 text-brand-light hover:text-white">
                    <XIcon className="w-6 h-6"/>
                </button>

                <div className="p-6">
                    <div className="flex justify-center mb-6">
                         <div className="bg-brand-accent p-3 rounded-full shadow-lg">
                            <ProfessorIcon className="w-12 h-12 text-white" />
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-4">{step.title}</h2>
                    <p className="text-brand-light mb-8">{step.text}</p>

                    <Button onClick={handleNext}>
                        {currentStep === steps.length - 1 ? "Começar a Estudar!" : "Próximo"}
                    </Button>
                </div>
                 <div className="flex justify-center gap-2 p-4">
                    {steps.map((_, index) => (
                        <div key={index} className={`w-2 h-2 rounded-full transition-colors ${index === currentStep ? 'bg-brand-accent' : 'bg-brand-gray'}`} />
                    ))}
                </div>
            </Card>
        </div>
    );
}