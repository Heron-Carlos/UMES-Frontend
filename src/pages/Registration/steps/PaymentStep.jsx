import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import FileUpload from '../../../components/common/FileUpload';
import Button from '../../../components/common/Button';
import FormField from '../../../components/common/FormField';
import { getPixInfo } from '../../../services/registration.service';
import './Step.css';
import './PaymentStep.css';

export default function PaymentStep({ registration }) {
  const { nextStep, prevStep, submitPaymentProof, isLoading, error, setError } = registration;
  const [proofFile, setProofFile] = useState(null);
  const [proofError, setProofError] = useState('');
  const [copied, setCopied] = useState(false);

  const { data: pixInfo, isLoading: pixLoading } = useQuery({
    queryKey: ['pixInfo'],
    queryFn: getPixInfo,
  });

  const copyPixCode = () => {
    navigator.clipboard.writeText(pixInfo.pixPayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleContinue = async () => {
    if (!proofFile) {
      setProofError('Comprovante de pagamento obrigatório.');
      return;
    }

    setProofError('');
    setError(null);

    try {
      await submitPaymentProof(proofFile);
      nextStep();
    } catch {
      // error is handled by the hook
    }
  };

  return (
    <div className="step">
      <h2 className="step__title">Pagamento via PIX</h2>

      {error && <p className="step__error">{error}</p>}

      <div className="payment-info">
        <p className="payment-info__text">
          Realize o pagamento de <strong>R$ {pixInfo?.amount || '...'}</strong> via PIX para a UMES Betim e depois anexe o comprovante abaixo.
        </p>
      </div>

      {pixLoading && (
        <div className="payment-qr__loading">
          <span className="spinner" />
          <span>Carregando QR Code...</span>
        </div>
      )}

      {pixInfo && (
        <div className="payment-qr">
          <img src={pixInfo.qrCode} alt="QR Code PIX" className="payment-qr__image" />

          <div className="payment-qr__details">
            <p className="payment-qr__label">Beneficiário</p>
            <p className="payment-qr__value">{pixInfo.merchantName}</p>

            <p className="payment-qr__label">Chave PIX ({pixInfo.pixKeyType})</p>
            <p className="payment-qr__value payment-qr__key">{pixInfo.pixKey}</p>

            <p className="payment-qr__label">Valor</p>
            <p className="payment-qr__value payment-qr__amount">R$ {pixInfo.amount}</p>
          </div>

          <div className="payment-qr__copy">
            <p className="payment-qr__copy-label">Ou copie o código PIX:</p>
            <div className="payment-qr__copy-row">
              <code className="payment-qr__code">{pixInfo.pixPayload.slice(0, 40)}...</code>
              <Button type="button" variant="outline" size="sm" onClick={copyPixCode}>
                {copied ? '✓ Copiado!' : 'Copiar'}
              </Button>
            </div>
          </div>
        </div>
      )}

      <FormField
        label="Comprovante de Pagamento"
        required
        error={proofError}
        hint="Foto ou PDF do comprovante de pagamento. Máx. 5MB."
      >
        <FileUpload
          label="Clique para enviar o comprovante"
          accept="image/jpeg,image/png,image/webp,application/pdf"
          onFileSelect={setProofFile}
          error={proofError}
        />
      </FormField>

      <div className="step__actions">
        <Button type="button" variant="ghost" onClick={prevStep}>
          ← Voltar
        </Button>
        <Button type="button" variant="primary" onClick={handleContinue} isLoading={isLoading}>
          Enviar Comprovante →
        </Button>
      </div>
    </div>
  );
}
