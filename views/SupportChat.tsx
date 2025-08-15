import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Spinner } from '../components/ui/Spinner';
import { ChatMessage } from '../types';
import { ProfessorIcon } from '../components/icons';

const MessageBubble = ({ message }: { message: ChatMessage }) => {
  const isUser = message.role === 'user';
  return (
    <div className={`flex items-start gap-3 ${isUser ? 'justify-end' : ''} animate-fade-in`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center flex-shrink-0">
          <ProfessorIcon className="w-5 h-5 text-white" />
        </div>
      )}
      <div
        className={`max-w-md lg:max-w-lg rounded-xl px-4 py-3 shadow-md ${
          isUser
            ? 'bg-brand-accent-secondary text-brand-primary rounded-br-none'
            : 'bg-brand-secondary text-white rounded-bl-none'
        }`}
      >
        <p className="text-sm">{message.text}</p>
      </div>
    </div>
  );
};


export default function SupportChat() {
  const { chatHistory, sendMessage, isChatbotLoading, setProfessorMessage } = useAppContext();
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  useEffect(() => {
    setProfessorMessage("Precisa de ajuda com alguma matéria ou quer dicas de estudo? É só me perguntar aqui!");
    return () => setProfessorMessage(null); // Clear message on unmount
  }, [setProfessorMessage]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isChatbotLoading) {
      sendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <h2 className="text-2xl font-bold text-white mb-4 border-b border-brand-gray pb-4">Fale com o Mentor</h2>
      <div className="flex-1 overflow-y-auto pr-2 space-y-6">
        {chatHistory.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isChatbotLoading && (
           <div className="flex items-start gap-3">
             <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center flex-shrink-0">
               <ProfessorIcon className="w-5 h-5 text-white" />
             </div>
             <div className="max-w-md rounded-xl px-4 py-3 bg-brand-secondary text-white rounded-bl-none">
                <Spinner size="sm" />
             </div>
           </div>
        )}
        <div ref={chatEndRef} />
      </div>
      <form onSubmit={handleSend} className="mt-6 flex gap-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite sua dúvida aqui..."
          className="flex-1 bg-brand-primary border border-brand-gray rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none disabled:opacity-50"
          disabled={isChatbotLoading}
        />
        <Button type="submit" isLoading={isChatbotLoading}>
          Enviar
        </Button>
      </form>
    </Card>
  );
}