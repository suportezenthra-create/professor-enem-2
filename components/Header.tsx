import React from 'react';
import { useLocation } from 'react-router-dom';
import { MenuIcon } from './icons';
import XPDisplay from './XPDisplay';

const titles: { [key: string]: string } = {
  '/dashboard': 'Sua Missão do Dia',
  '/plano-de-estudo': 'Missão da Semana',
  '/conteudos': 'Biblioteca do Saber',
  '/redacao': 'Sua Redação em Foco',
  '/questoes': 'Questões & Simulados',
  '/suporte': 'Fale com o Mentor',
  '/provao-enem': 'Provão ENEM: Simulação Real',
  '/perfil': 'Sua Análise de Perfil',
};

interface HeaderProps {
    onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const location = useLocation();
  const title = titles[location.pathname] || 'Professor ENEM';

  return (
    <header className="bg-brand-secondary shadow-md p-4 flex items-center justify-between border-b border-brand-gray">
      <div className="flex items-center">
        <button onClick={onMenuClick} className="text-brand-light hover:text-white mr-4 md:hidden">
            <MenuIcon className="w-6 h-6" />
        </button>
        <h1 className="text-xl md:text-2xl font-bold text-white">{title}</h1>
      </div>
      <div className="flex items-center">
        <XPDisplay />
      </div>
    </header>
  );
}