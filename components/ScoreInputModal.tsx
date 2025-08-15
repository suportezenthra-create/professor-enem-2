import React, { useState } from 'react';
import { Subject, Score } from '../types';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

interface ScoreInputModalProps {
  onClose: () => void;
  onSubmit: (scores: Omit<Score, 'id' | 'date'>[]) => void;
  isLoading: boolean;
}

const subjectsToInput = Object.values(Subject);

export default function ScoreInputModal({ onClose, onSubmit, isLoading }: ScoreInputModalProps) {
  const [scores, setScores] = useState<Record<Subject, string>>(() => {
    const initialState: Record<string, string> = {};
    subjectsToInput.forEach(s => {
      initialState[s] = '';
    });
    return initialState as Record<Subject, string>;
  });

  const handleScoreChange = (subject: Subject, value: string) => {
    setScores(prev => ({ ...prev, [subject]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newScores: Omit<Score, 'id' | 'date'>[] = subjectsToInput
      .map(subject => ({
        subject,
        score: parseInt(scores[subject], 10),
      }))
      .filter(s => !isNaN(s.score));
    
    if (newScores.length > 0) {
      onSubmit(newScores);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 p-4 animate-fade-in">
      <Card className="w-full max-w-lg border-brand-accent">
        <form onSubmit={handleSubmit}>
          <h2 className="text-2xl font-bold text-white mb-6">Adicionar Notas do Simulado</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto pr-2">
            {subjectsToInput.map(subject => (
              <div key={subject}>
                <label htmlFor={subject} className="block text-sm font-medium text-brand-light mb-1">
                  {subject}
                </label>
                <input
                  type="number"
                  id={subject}
                  value={scores[subject]}
                  onChange={e => handleScoreChange(subject, e.target.value)}
                  placeholder={subject === Subject.REDACAO ? "0-100" : "0-1000"}
                  max={subject === Subject.REDACAO ? 100 : 1000}
                  min="0"
                  className="w-full bg-brand-primary border border-brand-gray rounded-lg p-2 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none"
                />
              </div>
            ))}
          </div>
          <div className="flex justify-end space-x-4 mt-6">
            <Button type="button" variant="secondary" onClick={onClose} disabled={isLoading}>
              Cancelar
            </Button>
            <Button type="submit" isLoading={isLoading}>
              Enviar para Análise
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}