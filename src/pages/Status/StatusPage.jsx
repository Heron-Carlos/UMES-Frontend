import { useState } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import Button from '../../components/common/Button';
import FormField from '../../components/common/FormField';
import StatusBadge from '../../components/common/StatusBadge';
import { getStatusByCpf } from '../../services/registration.service';
import { formatCpf, formatDateTime } from '../../utils/formatters';
import { STATUS_LABELS } from '../../utils/constants';
import './StatusPage.css';

export default function StatusPage() {
  const [cpf, setCpf] = useState('');
  const [registration, setRegistration] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    const clean = cpf.replace(/\D/g, '');

    if (clean.length !== 11) {
      setError('Digite um CPF válido com 11 dígitos.');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const data = await getStatusByCpf(clean);
      setRegistration(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Cadastro não encontrado.');
      setRegistration(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCpfChange = (e) => {
    setCpf(formatCpf(e.target.value));
  };

  return (
    <div className="page">
      <Header />
      <main className="page__content">
        <div className="container--narrow">
          <div className="status-page__hero">
            <h1 className="status-page__title">Consultar Status</h1>
            <p className="status-page__subtitle">
              Digite seu CPF para acompanhar sua solicitação de carteirinha
            </p>
          </div>

          <div className="card">
            <form onSubmit={handleSearch} className="status-page__form">
              <FormField label="CPF" required error={error}>
                <input
                  className={`field__input ${error ? 'field__input--error' : ''}`}
                  placeholder="000.000.000-00"
                  value={cpf}
                  onChange={handleCpfChange}
                  maxLength={14}
                />
              </FormField>
              <Button type="submit" variant="primary" isLoading={isLoading} full>
                Consultar
              </Button>
            </form>
          </div>

          {registration && (
            <div className="card status-result">
              <div className="status-result__header">
                <div>
                  <h2 className="status-result__name">{registration.name}</h2>
                  <span className="status-result__cpf">{formatCpf(registration.cpf)}</span>
                </div>
                <StatusBadge status={registration.status} />
              </div>

              <div className="status-result__timeline">
                {STATUS_STEPS.map((step, index) => {
                  const stepIndex = STATUS_STEPS.findIndex(
                    (s) => s.key === registration.status
                  );
                  const isCompleted = index < stepIndex;
                  const isActive = step.key === registration.status;

                  return (
                    <div
                      key={step.key}
                      className={`status-timeline__item ${isCompleted ? 'status-timeline__item--done' : ''} ${isActive ? 'status-timeline__item--active' : ''}`}
                    >
                      <div className="status-timeline__dot" />
                      <div className="status-timeline__content">
                        <span className="status-timeline__label">{step.label}</span>
                        {isActive && (
                          <span className="status-timeline__date">
                            Atualizado em: {formatDateTime(registration.updated_at)}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

const STATUS_STEPS = [
  { key: 'pending_payment', label: 'Aguardando Pagamento' },
  { key: 'payment_review', label: 'Comprovante em Análise' },
  { key: 'payment_approved', label: 'Pagamento Aprovado' },
  { key: 'card_production', label: 'Carteirinha em Produção' },
  { key: 'card_delivered', label: 'Carteirinha Entregue' },
  { key: 'active', label: 'Carteirinha Ativa' },
];
