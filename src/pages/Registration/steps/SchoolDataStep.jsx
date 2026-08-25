import { useForm } from 'react-hook-form';
import FormField from '../../../components/common/FormField';
import Button from '../../../components/common/Button';
import { SHIFT_OPTIONS } from '../../../utils/constants';
import './Step.css';

export default function SchoolDataStep({ registration }) {
  const { formData, updateFormData, nextStep, prevStep, submitPersonalAndSchoolData, isLoading, error } = registration;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: formData });

  const onSubmit = async (data) => {
    try {
      await submitPersonalAndSchoolData(data);
      nextStep();
    } catch {
      // error shown via registration.error
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="step">
      <h2 className="step__title">Dados Escolares</h2>

      {error && <p className="step__error">{error}</p>}

      <div className="step__fields">
        <FormField label="Nome da Escola / Instituição" required error={errors.school_name?.message}>
          <input
            className={`field__input ${errors.school_name ? 'field__input--error' : ''}`}
            placeholder="Ex: E.E. João da Silva"
            {...register('school_name', { required: 'Nome da escola obrigatório.' })}
          />
        </FormField>

        <div className="grid-2">
          <FormField label="Série / Curso" required error={errors.grade?.message}>
            <input
              className={`field__input ${errors.grade ? 'field__input--error' : ''}`}
              placeholder="Ex: 3º Ano Médio"
              {...register('grade', { required: 'Série/curso obrigatório.' })}
            />
          </FormField>

          <FormField label="Turno" required error={errors.shift?.message}>
            <select
              className={`field__select ${errors.shift ? 'field__select--error' : ''}`}
              {...register('shift', { required: 'Turno obrigatório.' })}
            >
              <option value="">Selecione</option>
              {SHIFT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </FormField>
        </div>
      </div>

      <div className="step__actions">
        <Button type="button" variant="ghost" onClick={prevStep}>
          ← Voltar
        </Button>
        <Button type="submit" variant="primary" isLoading={isLoading}>
          Continuar →
        </Button>
      </div>
    </form>
  );
}
