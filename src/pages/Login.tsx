import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import loginUser from '../services/login';
import "../../styles/login.css"
import "../../styles/media/mobile.css"
import "../../styles/media/tablet.css"

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from || '/admin/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await loginUser(email, password);
      
      if (response.success) {
        setMessage(response.data?.user?.email ?? '');
        navigate(redirectTo);
      } else {
        setMessage(response.error || 'Erro ao realizar login.');
      }
    } catch (err) {
      setMessage('Ocorreu um erro inesperado.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-payload">
        <form onSubmit={handleSubmit} method="post">
          <h2>LOGIN</h2>
          
          <div className="field">
            <label htmlFor="email">email</label>
            <input 
              type="email" 
              name="email" 
              id="email" 
              autoComplete="email"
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
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              required 
            />
          </div>
          
          <button type="submit" id="send" disabled={loading}>
            {loading ? 'Carregando...' : 'Enviar'}
          </button>

          {message && (
          <p id="msg" className={message.includes('@') ? 'success' : 'error'}>
            {message}
          </p>
        )}

          <p className="auth-switch">
            Não tem conta? <Link to="/cadastro">Criar conta</Link>
          </p>
        </form>      
        
      </div>
    </main>
  );
};

export default LoginPage;