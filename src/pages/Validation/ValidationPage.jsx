import { useState } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import { validateCard } from '../../services/registration.service';
import { formatCpf, formatDate } from '../../utils/formatters';
import './ValidationPage.css';

const SHIFT_LABELS = {
  manha: 'Manhã',
  tarde: 'Tarde',
  noite: 'Noite',
  integral: 'Integral',
};

const EDUCATION_LABELS = {
  infantil: 'Educação Infantil',
  fundamental: 'Ensino Fundamental',
  medio: 'Ensino Médio',
  tecnico: 'Ensino Técnico',
  superior: 'Ensino Superior',
  pos_graduacao: 'Pós-graduação',
  mestrado_doutorado: 'Mestrado / Doutorado',
};

export default function ValidationPage() {
  const [cpf, setCpf] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCpfChange = (e) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 11);
    setCpf(formatCpf(raw));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const data = await validateCard(cpf);
      setResult(data);
    } catch (err) {
      const msg = err.response?.data?.message || 'Carteirinha não encontrada para este CPF.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCpf('');
    setResult(null);
    setError('');
  };

  return (
    <div className="page">
      <Header />
      <main className="page__content">
        <div className="container--narrow">
          <div className="validation-header">
            <h1 className="validation-header__title">Validar Carteirinha</h1>
            <p className="validation-header__description">
              Digite o CPF do estudante para verificar se a carteirinha está ativa e válida.
            </p>
          </div>

          <div className="card validation-form-card">
            <form onSubmit={handleSubmit} className="validation-form">
              <label className="form-label" htmlFor="cpf-input">
                CPF do estudante
              </label>
              <div className="validation-form__row">
                <input
                  id="cpf-input"
                  type="text"
                  className="form-input"
                  placeholder="000.000.000-00"
                  value={cpf}
                  onChange={handleCpfChange}
                  inputMode="numeric"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={loading || cpf.replace(/\D/g, '').length !== 11}
                >
                  {loading ? 'Verificando...' : 'Verificar'}
                </button>
              </div>
            </form>
          </div>

          {error && (
            <div className="validation-result validation-result--invalid">
              <div className="validation-result__icon">✗</div>
              <div className="validation-result__body">
                <h2 className="validation-result__title">Carteirinha Não Encontrada</h2>
                <p className="validation-result__message">{error}</p>
              </div>
              <button className="btn btn--outline validation-result__btn" onClick={handleReset}>
                Nova consulta
              </button>
            </div>
          )}

          {result && !result.valid && (
            <div className="validation-result validation-result--invalid">
              <div className="validation-result__icon">✗</div>
              <div className="validation-result__body">
                <h2 className="validation-result__title">Carteirinha Inativa</h2>
                <p className="validation-result__message">
                  Esta carteirinha ainda não foi ativada ou está pendente de processamento.
                </p>
              </div>
              <button className="btn btn--outline validation-result__btn" onClick={handleReset}>
                Nova consulta
              </button>
            </div>
          )}

          {result && result.valid && (
            <div className="validation-result validation-result--valid">
              <div className="validation-result__header">
                <div className="validation-result__icon">✓</div>
                <div>
                  <h2 className="validation-result__title">Carteirinha Válida</h2>
                  <p className="validation-result__subtitle">
                    Documento verificado — UMES Betim
                  </p>
                </div>
              </div>

              <div className="validation-card">
                <div className="validation-card__badge">
                  <span className="validation-card__badge-text">VÁLIDA</span>
                </div>

                <div className="validation-card__info">
                  <div className="validation-card__row">
                    <span className="validation-card__label">Nome</span>
                    <span className="validation-card__value">{result.registration.name}</span>
                  </div>
                  <div className="validation-card__row">
                    <span className="validation-card__label">Instituição</span>
                    <span className="validation-card__value">{result.registration.school_name}</span>
                  </div>
                  <div className="validation-card__row">
                    <span className="validation-card__label">Nível de ensino</span>
                    <span className="validation-card__value">
                      {EDUCATION_LABELS[result.registration.education_level] || result.registration.education_level}
                    </span>
                  </div>
                  <div className="validation-card__row">
                    <span className="validation-card__label">Série / Turno</span>
                    <span className="validation-card__value">
                      {result.registration.grade} — {SHIFT_LABELS[result.registration.shift] || result.registration.shift}
                    </span>
                  </div>
                  {result.registration.activated_at && (
                    <div className="validation-card__row">
                      <span className="validation-card__label">Ativada em</span>
                      <span className="validation-card__value">
                        {formatDate(result.registration.activated_at)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="validation-card__footer">
                  <img src="/logo-umes.png" alt="UMES Betim" className="validation-card__logo" />
                  <span className="validation-card__issuer">Emitida por UMES Betim</span>
                </div>
              </div>

              <button className="btn btn--outline" onClick={handleReset}>
                Nova consulta
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
