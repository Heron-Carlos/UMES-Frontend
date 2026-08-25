import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import { activateCardByCode } from '../../services/registration.service';
import { formatCpf, formatDate } from '../../utils/formatters';
import './ActivationPage.css';

export default function ActivationPage() {
  const [cpf, setCpf] = useState('');
  const [cardCode, setCardCode] = useState('');
  const [state, setState] = useState('idle'); // idle | loading | success | already_active | not_ready | error
  const [registration, setRegistration] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCpfChange = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 11);
    setCpf(
      digits
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setState('loading');

    try {
      const result = await activateCardByCode(cpf, cardCode.trim().toUpperCase());

      if (result.alreadyActive) {
        setState('already_active');
        setRegistration(result.registration);
        return;
      }

      if (result.activated) {
        setState('success');
        setRegistration(result.registration);
        return;
      }

      setState('not_ready');
      setRegistration(result.registration);
    } catch (err) {
      setState('error');
      setErrorMsg(err.response?.data?.message || 'CPF ou código inválido. Verifique os dados e tente novamente.');
    }
  };

  return (
    <div className="page">
      <Header />
      <main className="page__content">
        <div className="container--narrow">
          <div className="card activation-card">

            {(state === 'idle' || state === 'error') && (
              <>
                <div className="activation-card__header">
                  <div className="activation-card__icon">🎓</div>
                  <h1 className="activation-card__title">Ativar Carteirinha</h1>
                  <p className="activation-card__subtitle">
                    Digite seu CPF e o código impresso na sua carteirinha para ativá-la.
                  </p>
                </div>

                {state === 'error' && (
                  <div className="alert alert--error activation-card__alert">{errorMsg}</div>
                )}

                <form onSubmit={handleSubmit} className="activation-card__form">
                  <div className="field">
                    <label className="field__label">CPF</label>
                    <input
                      className="field__input"
                      placeholder="000.000.000-00"
                      value={cpf}
                      onChange={handleCpfChange}
                      inputMode="numeric"
                      required
                    />
                  </div>

                  <div className="field">
                    <label className="field__label">Código da Carteirinha</label>
                    <input
                      className="field__input activation-card__code-input"
                      placeholder="Ex: UMES-2024-0001"
                      value={cardCode}
                      onChange={(e) => setCardCode(e.target.value.toUpperCase())}
                      required
                      maxLength={20}
                    />
                    <span className="field__hint">
                      O código está impresso na parte frontal da sua carteirinha.
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="btn btn--primary btn--full"
                  >
                    Ativar Carteirinha
                  </button>
                </form>
              </>
            )}

            {state === 'loading' && (
              <div className="activation-card__loading">
                <span className="spinner" style={{ width: 40, height: 40 }} />
                <p>Verificando...</p>
              </div>
            )}

            {state === 'success' && (
              <div className="activation-card__result">
                <div className="activation-card__icon activation-card__icon--success">✅</div>
                <h1 className="activation-card__title">Carteirinha Ativada!</h1>
                <p className="activation-card__subtitle">
                  Sua carteirinha estudantil UMES Betim foi ativada com sucesso.
                </p>
                <StudentInfo registration={registration} />
                <Link to="/validar" className="btn btn--outline btn--full" style={{ marginTop: 20 }}>
                  Validar Carteirinha
                </Link>
              </div>
            )}

            {state === 'already_active' && (
              <div className="activation-card__result">
                <div className="activation-card__icon">✨</div>
                <h1 className="activation-card__title">Carteirinha Já Ativa</h1>
                <p className="activation-card__subtitle">
                  Esta carteirinha já está ativa e válida.
                </p>
                <StudentInfo registration={registration} />
                <Link to="/validar" className="btn btn--outline btn--full" style={{ marginTop: 20 }}>
                  Validar Carteirinha
                </Link>
              </div>
            )}

            {state === 'not_ready' && (
              <div className="activation-card__result">
                <div className="activation-card__icon activation-card__icon--warn">⏳</div>
                <h1 className="activation-card__title">Não Disponível</h1>
                <p className="activation-card__subtitle">
                  Sua carteirinha ainda não foi liberada para ativação.
                  Aguarde a confirmação de entrega e tente novamente.
                </p>
                <button
                  className="btn btn--ghost btn--full"
                  style={{ marginTop: 20 }}
                  onClick={() => setState('idle')}
                >
                  Tentar Novamente
                </button>
              </div>
            )}

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function StudentInfo({ registration }) {
  if (!registration) return null;

  return (
    <div className="student-info">
      <div className="student-info__row">
        <span className="student-info__label">Nome</span>
        <span className="student-info__value">{registration.name}</span>
      </div>
      <div className="student-info__row">
        <span className="student-info__label">CPF</span>
        <span className="student-info__value">{formatCpf(registration.cpf)}</span>
      </div>
      <div className="student-info__row">
        <span className="student-info__label">Escola</span>
        <span className="student-info__value">{registration.school_name}</span>
      </div>
      <div className="student-info__row">
        <span className="student-info__label">Série / Turno</span>
        <span className="student-info__value">{registration.grade} — {registration.shift}</span>
      </div>
      {registration.activated_at && (
        <div className="student-info__row">
          <span className="student-info__label">Ativada em</span>
          <span className="student-info__value">{formatDate(registration.activated_at)}</span>
        </div>
      )}
    </div>
  );
}
