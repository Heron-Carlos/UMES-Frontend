import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import Button from '../../components/common/Button';
import FormField from '../../components/common/FormField';
import './AdminLoginPage.css';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAdminAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Email ou senha inválidos.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-page__card card">
        <div className="login-page__brand">
          <img src="/logo-umes.png" alt="UMES Betim" className="login-page__logo" />
          <h1 className="login-page__title">Painel Administrativo</h1>
          <p className="login-page__subtitle">UMES Betim — Carteirinha Estudantil</p>
        </div>

        {error && <div className="alert alert--error">{error}</div>}

        <form onSubmit={handleSubmit} className="login-page__form">
          <FormField label="Email" required>
            <input
              type="email"
              className="field__input"
              placeholder="admin@umes.org"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FormField>

          <FormField label="Senha" required>
            <input
              type="password"
              className="field__input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </FormField>

          <Button type="submit" variant="primary" full isLoading={isLoading}>
            Entrar
          </Button>
        </form>
      </div>
    </div>
  );
}
