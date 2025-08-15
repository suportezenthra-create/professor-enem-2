import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Subject } from '../types';
import { Button } from '../components/ui/Button';
import { Spinner } from '../components/ui/Spinner';
import { getGeneratedContentExplanation } from '../services/geminiService';
import { BookOpenIcon } from '../components/icons';
import { useAppContext } from '../hooks/useAppContext';

const suggestedTopics: Record<string, string[]> = {
  [Subject.MATEMATICA]: ['Funções de 1º e 2º Grau', 'Análise Combinatória', 'Probabilidade', 'Geometria Espacial'],
  [Subject.PORTUGUES]: ['Interpretação de Texto', 'Figuras de Linguagem', 'Variação Linguística', 'Modernismo no Brasil'],
  [Subject.HISTORIA]: ['Era Vargas', 'Ditadura Militar no Brasil', 'Guerra Fria', 'Revolução Industrial'],
  [Subject.GEOGRAFIA]: ['Globalização', 'Questões Ambientais', 'Urbanização Brasileira', 'Climas do Brasil'],
  [Subject.BIOLOGIA]: ['Genética e Leis de Mendel', 'Ecologia', 'Citologia', 'Evolução'],
  [Subject.QUIMICA]: ['Estequiometria', 'Química Orgânica: Funções', 'Termoquímica', 'Eletroquímica'],
  [Subject.FISICA]: ['Cinemática', 'Leis de Newton', 'Termodinâmica', 'Óptica'],
  [Subject.REDACAO]: ['Estrutura Dissertativa-Argumentativa', 'Uso de Conectivos', 'Repertório Sociocultural', 'Proposta de Intervenção'],
};


export default function ContentLibrary() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [topic, setTopic] = useState('');
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { setProfessorMessage } = useAppContext();

  const handleGenerate = async () => {
    if (!selectedSubject || !topic) return;
    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);
    setProfessorMessage(`Ótima escolha! Estou buscando as melhores informações sobre "${topic}"...`);
    try {
      const content = await getGeneratedContentExplanation(selectedSubject, topic);
      setGeneratedContent(content);
      setProfessorMessage("Prontinho! Aqui está sua explicação. Bons estudos!");
    } catch (e) {
      setError('Falha ao gerar o conteúdo. Por favor, tente novamente mais tarde.');
      setProfessorMessage("Ops! Tive um problema para buscar esse conteúdo. Tente outro, por favor.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSubjectSelect = (subject: Subject) => {
    setSelectedSubject(subject);
    setTopic('');
    setGeneratedContent(null);
    setError(null);
    setProfessorMessage(`Matéria selecionada: ${subject}. Agora escolha um tópico ou digite o seu!`);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white">Consulte o Especialista</h2>
        <p className="text-brand-light mt-1">Selecione uma matéria e um tópico para receber uma explicação sob medida.</p>
      </div>

      <Card>
        <h3 className="text-xl font-semibold text-white mb-4">1. Selecione a Matéria</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {(Object.values(Subject)).map(subject => (
                <button
                    key={subject}
                    onClick={() => handleSubjectSelect(subject)}
                    className={`p-4 rounded-lg text-center font-semibold transition-all duration-200 border-2 ${selectedSubject === subject ? 'bg-brand-accent text-white border-brand-accent' : 'bg-brand-secondary text-brand-light border-transparent hover:border-brand-accent-secondary'}`}
                >
                    {subject}
                </button>
            ))}
        </div>
      </Card>
      
      {selectedSubject && (
        <Card>
            <h3 className="text-xl font-semibold text-white mb-4">2. Escolha ou Digite um Tópico</h3>
            <div className="mb-4">
                <p className="text-brand-light mb-2">Sugestões para {selectedSubject}:</p>
                <div className="flex flex-wrap gap-2">
                    {suggestedTopics[selectedSubject]?.map(suggested => (
                        <button
                            key={suggested}
                            onClick={() => setTopic(suggested)}
                            className={`px-3 py-1 rounded-full text-sm transition-colors ${topic === suggested ? 'bg-brand-accent text-white font-bold' : 'bg-brand-gray hover:bg-brand-gray/70 text-brand-text'}`}
                        >
                            {suggested}
                        </button>
                    ))}
                </div>
            </div>
            
            <div className="mt-4">
                 <label htmlFor="custom-topic" className="block text-sm font-medium text-brand-light mb-1">
                  Ou digite um tópico específico:
                </label>
                <input
                    id="custom-topic"
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder={`Ex: Ciclo do Carbono em ${selectedSubject}`}
                    className="w-full bg-brand-primary border border-brand-gray rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none"
                />
            </div>
            
            <div className="mt-6 text-right">
                <Button onClick={handleGenerate} isLoading={isLoading} disabled={!topic || isLoading}>
                    Solicitar Explicação
                </Button>
            </div>
        </Card>
      )}

      {(isLoading || error || generatedContent) && (
        <Card>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <BookOpenIcon className="mr-3 text-brand-accent"/>
                Material de Estudo
            </h3>
            {isLoading && (
                <div className="flex flex-col items-center justify-center h-48">
                    <Spinner />
                    <p className="mt-4 text-brand-light">Seu mentor está preparando o material...</p>
                </div>
            )}
            {error && <p className="text-red-400">{error}</p>}
            {generatedContent && (
                <div className="prose prose-invert max-w-none prose-p:text-brand-text prose-headings:text-white prose-strong:text-brand-accent">
                  {generatedContent}
                </div>
            )}
        </Card>
      )}
    </div>
  );
}