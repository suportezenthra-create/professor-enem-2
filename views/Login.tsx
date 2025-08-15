import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProfessorIcon } from '../components/icons';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }
    setError('');
    setIsLoading(true);
    try {
      await login(email, password);
      // O App.tsx agora lida com a exibição do modal de perfil, se necessário.
      // O useEffect no App.tsx cuidará da navegação implícita mostrando o modal.
      navigate('/dashboard');
    } catch (err) {
      setError('Falha no login. Verifique suas credenciais.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-primary flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md text-center">
        <div className="flex justify-center mb-6">
            <ProfessorIcon className="w-24 h-24 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Bem-vindo(a) de volta!</h1>
        <p className="text-brand-light mb-8">Sua jornada para a aprovação continua aqui.</p>

        <Card className="w-full border-brand-accent">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu e-mail"
                  className="w-full bg-brand-primary border border-brand-gray rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none"
                  required
                />
              </div>
              <div>
                <label htmlFor="password" className="sr-only">Senha</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Sua senha"
                  className="w-full bg-brand-primary border border-brand-gray rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none"
                  required
                />
              </div>
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <Button type="submit" className="w-full" isLoading={isLoading}>
              Entrar
            </Button>
          </form>
        </Card>

        <p className="mt-6 text-brand-light">
          Não tem uma conta?{' '}
          <Link to="/register" className="font-semibold text-brand-accent-secondary hover:underline">
            Crie uma agora
          </Link>
        </p>
      </div>
    </div>
  );
}