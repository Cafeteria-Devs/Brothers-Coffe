import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import registerUser from '../services/signup';
import "../../styles/login.css";
import "../../styles/media/mobile.css";
import "../../styles/media/tablet.css";

const CadastroPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from || '/cardapio';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setIsSuccess(false);

    if (password.length < 6) {
      setMessage('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    if (password !== confirmPassword) {
      setMessage('As senhas não coincidem.');
      return;
    }

    setLoading(true);
    try {
      const response = await registerUser(email, password, name);

      if (!response.success) {
        setMessage(response.error || 'Erro ao criar conta.');
        return;
      }

      setIsSuccess(true);
      if (response.data?.session) {
        setMessage('Conta criada com sucesso! Redirecionando...');
        window.setTimeout(() => navigate(redirectTo), 1200);
      } else {
        setMessage('Conta criada! Verifique seu e-mail para confirmar o cadastro.');
      }
    } catch {
      setMessage('Ocorreu um erro inesperado.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-payload">
        <form onSubmit={handleSubmit} method="post">
          <h2>CRIAR CONTA</h2>

          <div className="field">
            <label htmlFor="name">nome</label>
            <input
              type="text"
              name="name"
              id="name"
              autoComplete="name"
              placeholder="Seu nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="email">email</label>
            <input
              type="email"
              name="email"
              id="email"
              autoComplete="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="pass">senha</label>
            <input
              type="password"
              name="pass"
              id="pass"
              autoComplete="new-password"
              placeholder="Mínimo de 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              minLength={6}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="confirmPass">confirmar senha</label>
            <input
              type="password"
              name="confirmPass"
              id="confirmPass"
              autoComplete="new-password"
              placeholder="Repita a senha"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
              minLength={6}
              required
            />
          </div>

          <button type="submit" id="send" disabled={loading}>
            {loading ? 'Criando conta...' : 'Criar Conta'}
          </button>

          {message && (
            <p id="msg" className={isSuccess ? 'success' : 'error'}>
              {message}
            </p>
          )}

          <p className="auth-switch">
            Já possui uma conta? <Link to="/login">Entrar</Link>
          </p>
        </form>
      </div>
    </main>
  );
};

export default CadastroPage;
