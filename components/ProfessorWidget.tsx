import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { ProfessorIcon, LightbulbIcon, XIcon } from './icons';

export default function ProfessorWidget() {
  const { professorMessage, setProfessorMessage } = useAppContext();

  const handleAvatarClick = () => {
    if (!professorMessage) {
      setProfessorMessage("Olá! Estou aqui para te guiar. Qualquer coisa, é só chamar!");
    }
  };

  const handleDismiss = () => {
    setProfessorMessage(null);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end gap-4">
      {professorMessage && (
        <div className="w-64 bg-brand-secondary rounded-lg shadow-2xl p-4 border border-brand-gray animate-slide-in-up">
          <button onClick={handleDismiss} className="absolute top-2 right-2 text-brand-light hover:text-white">
            <XIcon className="w-4 h-4" />
          </button>
          <div className="flex items-start space-x-3">
            <LightbulbIcon className="w-6 h-6 text-brand-accent-secondary flex-shrink-0" />
            <p className="text-brand-text text-sm pr-4">{professorMessage}</p>
          </div>
        </div>
      )}
      <button onClick={handleAvatarClick} className="bg-brand-accent p-3 rounded-full shadow-lg hover:scale-110 transition-transform duration-300">
        <ProfessorIcon className="w-10 h-10 text-white" />
      </button>
    </div>
  );
}