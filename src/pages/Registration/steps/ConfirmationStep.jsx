import { Link } from 'react-router-dom';
import './Step.css';
import './ConfirmationStep.css';

export default function ConfirmationStep({ registration }) {
  const { formData, registrationId } = registration;

  return (
    <div className="step">
      <div className="confirmation">
        <div className="confirmation__icon">✅</div>
        <h2 className="confirmation__title">Solicitação Enviada!</h2>
        <p className="confirmation__text">
          Sua solicitação foi recebida com sucesso. Agora nosso time irá analisar
          o seu comprovante de pagamento. Você receberá uma notificação por email.
        </p>

        <div className="confirmation__card">
          <div className="confirmation__row">
            <span className="confirmation__label">Nome</span>
            <span className="confirmation__value">{formData.name}</span>
          </div>
          <div className="confirmation__row">
            <span className="confirmation__label">Email</span>
            <span className="confirmation__value">{formData.email}</span>
          </div>
          <div className="confirmation__row">
            <span className="confirmation__label">Número de Protocolo</span>
            <span className="confirmation__value confirmation__value--primary">
              {registrationId?.slice(0, 8).toUpperCase()}
            </span>
          </div>
        </div>

        <div className="confirmation__steps">
          <h3 className="confirmation__steps-title">Próximas Etapas</h3>
          <ol className="confirmation__timeline">
            <li>Análise do comprovante de pagamento</li>
            <li>Produção da carteirinha</li>
            <li>Entrega da carteirinha</li>
            <li>Ativação pelo QR Code</li>
          </ol>
        </div>

        <Link to="/status" className="btn btn--primary">
          Consultar Status da Solicitação
        </Link>
      </div>
    </div>
  );
}
