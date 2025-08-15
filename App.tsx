import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './views/Dashboard';
import StudyPlan from './views/StudyPlan';
import ContentLibrary from './views/ContentLibrary';
import SupportChat from './views/SupportChat';
import Redacao from './views/Redacao';
import Questoes from './views/Questoes';
import ProfessorWidget from './components/ProfessorWidget';
import OnboardingTutorial from './components/OnboardingTutorial';
import Login from './views/Login';
import Register from './views/Register';
import ProvaoEnem from './views/ProvaoEnem';
import BehavioralProfileModal from './components/BehavioralProfileModal';
import Perfil from './views/Perfil';

const AppContent = () => {
    const { isAuthenticated, behavioralState, fetchBehavioralQuestions } = useAppContext();
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [showTutorial, setShowTutorial] = useState(false);

    useEffect(() => {
        if (isAuthenticated) {
            const hasSeenTutorial = localStorage.getItem('hasSeenTutorial');
            if (!hasSeenTutorial) {
                setShowTutorial(true);
            }
        }
    }, [isAuthenticated]);
    
    useEffect(() => {
        if(behavioralState.showModal){
            fetchBehavioralQuestions();
        }
    }, [behavioralState.showModal, fetchBehavioralQuestions]);


    const handleFinishTutorial = () => {
        localStorage.setItem('hasSeenTutorial', 'true');
        setShowTutorial(false);
    };

    if (!isAuthenticated) {
        return (
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        );
    }

    return (
        <div className="flex h-screen bg-brand-primary">
            <Sidebar isOpen={isSidebarOpen} setIsOpen={setSidebarOpen} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header onMenuClick={() => setSidebarOpen(true)} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-8">
                    <Routes>
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/plano-de-estudo" element={<StudyPlan />} />
                        <Route path="/conteudos" element={<ContentLibrary />} />
                        <Route path="/suporte" element={<SupportChat />} />
                        <Route path="/redacao" element={<Redacao />} />
                        <Route path="/questoes" element={<Questoes />} />
                        <Route path="/provao-enem" element={<ProvaoEnem />} />
                        <Route path="/perfil" element={<Perfil />} />
                        <Route path="*" element={<Navigate to="/dashboard" replace />} />
                    </Routes>
                </main>
            </div>
            <ProfessorWidget />
            {showTutorial && <OnboardingTutorial onFinish={handleFinishTutorial} />}
            {behavioralState.showModal && <BehavioralProfileModal />}
        </div>
    );
};

export default function App() {
  return (
    <HashRouter>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </HashRouter>
  );
}