import { useState } from 'react';
import FormField from '../../../components/common/FormField';
import FileUpload from '../../../components/common/FileUpload';
import Button from '../../../components/common/Button';
import './Step.css';

export default function PhotoUploadStep({ registration }) {
  const { nextStep, prevStep, submitPhoto, submitDocument, isLoading, error, setError } = registration;

  const [photoFile, setPhotoFile] = useState(null);
  const [documentFile, setDocumentFile] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const handleContinue = async () => {
    const newErrors = {};
    if (!photoFile) newErrors.photo = 'Foto obrigatória.';
    if (!documentFile) newErrors.document = 'Documento obrigatório.';

    if (Object.keys(newErrors).length > 0) {
      setFieldErrors(newErrors);
      return;
    }

    setFieldErrors({});
    setError(null);

    try {
      await submitPhoto(photoFile);
      await submitDocument(documentFile);
      nextStep();
    } catch {
      // error is handled by the hook
    }
  };

  return (
    <div className="step">
      <h2 className="step__title">Foto e Documento</h2>

      {error && <p className="step__error">{error}</p>}

      <div className="step__fields">
        <FormField
          label="Foto do Estudante"
          required
          error={fieldErrors.photo}
        >
          <div className="photo-guidelines">
            <p className="photo-guidelines__title">📸 Como deve ser a foto</p>
            <ul className="photo-guidelines__list">
              <li>✅ Rosto centralizado e bem iluminado</li>
              <li>✅ Fundo branco ou neutro (sem padrões)</li>
              <li>✅ Olhos abertos, sem óculos</li>
              <li>✅ Expressão neutra, boca fechada</li>
              <li>✅ Sem chapéu, boné ou acessórios na cabeça</li>
              <li>✅ Formato parecido com foto 3×4</li>
            </ul>
            <p className="photo-guidelines__note">
              ⚠️ Essa foto será impressa na sua carteirinha. Fotos fora dos padrões podem ser recusadas.
            </p>
          </div>
          <FileUpload
            label="Clique para enviar sua foto"
            accept="image/jpeg,image/png,image/webp"
            onFileSelect={setPhotoFile}
            error={fieldErrors.photo}
            preview
          />
        </FormField>

        <FormField
          label="Documento Escolar (declaração de matrícula)"
          required
          error={fieldErrors.document}
          hint="Declaração de matrícula ou comprovante escolar. JPG, PNG ou PDF. Máx. 5MB."
        >
          <FileUpload
            label="Clique para enviar o documento"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            onFileSelect={setDocumentFile}
            error={fieldErrors.document}
          />
        </FormField>
      </div>

      <div className="step__actions">
        <Button type="button" variant="ghost" onClick={prevStep}>
          ← Voltar
        </Button>
        <Button type="button" variant="primary" onClick={handleContinue} isLoading={isLoading}>
          Continuar →
        </Button>
      </div>
    </div>
  );
}
