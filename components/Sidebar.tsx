import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, CalendarIcon, BookOpenIcon, MessageCircleIcon, ProfessorIcon, XIcon, FileTextIcon, CheckSquareIcon, LogoutIcon, BrainCircuitIcon, ClipboardCheckIcon } from './icons';
import { useAppContext } from '../hooks/useAppContext';

const navItems = [
  { path: '/dashboard', label: 'Missão do Dia', icon: HomeIcon },
  { path: '/plano-de-estudo', label: 'Plano de Estudo', icon: CalendarIcon },
  { path: '/perfil', label: 'Análise de Perfil', icon: BrainCircuitIcon },
  { path: '/conteudos', label: 'Conteúdos', icon: BookOpenIcon },
  { path: '/redacao', label: 'Redação', icon: FileTextIcon },
  { path: '/questoes', label: 'Questões', icon: CheckSquareIcon },
  { path: '/provao-enem', label: 'Provão ENEM', icon: ClipboardCheckIcon },
  { path: '/suporte', label: 'Suporte', icon: MessageCircleIcon },
];

const NavItem = ({ path, label, icon: Icon, onClick }: typeof navItems[0] & { onClick: () => void }) => {
  const baseClasses = 'flex items-center px-4 py-3 rounded-lg transition-colors duration-200';
  const inactiveClasses = 'text-brand-light hover:bg-brand-gray hover:text-white';
  const activeClasses = 'bg-brand-accent text-white font-semibold';
  
  return (
    <NavLink
      to={path}
      onClick={onClick}
      className={({ isActive }) => `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
    >
      <Icon className="w-5 h-5 mr-4" />
      <span>{label}</span>
    </NavLink>
  );
};

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const { user, logout } = useAppContext();

  return (
    <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-brand-secondary p-4 flex flex-col space-y-4 shadow-lg transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex items-center justify-between p-4 mb-6">
        <div className="flex items-center space-x-3">
            <ProfessorIcon className="w-12 h-12 text-brand-accent"/>
            <span className="text-xl font-bold text-white">Professor ENEM</span>
        </div>
        <button onClick={() => setIsOpen(false)} className="md:hidden text-brand-light hover:text-white">
            <XIcon className="w-6 h-6"/>
        </button>
      </div>
      <nav className="flex-1 flex flex-col space-y-2">
        {navItems.map(item => (
          <NavItem key={item.path} {...item} onClick={() => setIsOpen(false)} />
        ))}
      </nav>
      
      <div className="mt-auto space-y-4">
        <div className="px-4 text-brand-light">
          <p className="text-sm font-semibold text-white">{user?.name}</p>
          <p className="text-xs">{user?.email}</p>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center px-4 py-3 rounded-lg transition-colors duration-200 text-brand-light hover:bg-red-500/20 hover:text-red-300"
        >
          <LogoutIcon className="w-5 h-5 mr-4" />
          <span>Sair</span>
        </button>
      </div>
    </div>
  );
}